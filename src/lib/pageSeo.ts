import { brand, destinations, tours } from './data';
import { getMinPrice } from './tourPrice';
import { CANONICAL_ORIGIN as origin } from './canonical';
import { articleTitle, staticTitle } from './seoTitles';

interface Article {
  title: string;
  slug: string;
  seoTitle?: string;
  metaDescription?: string;
  excerpt?: string;
  cover?: string;
  publishedAt?: string;
  updatedAt?: string;
  category?: string;
}

const descriptions = new Map<string, string>([
  ['/', 'Ride the Ha Giang Loop in northern Vietnam with local guides. Join a small group of up to 8 guests or plan a private tour by motorbike, jeep or car.'],
  ['/about', 'Meet the Odyssey team in Ha Giang City and learn how local guides plan routes, village stops and overnight stays on the Ha Giang Loop.'],
  ['/journeys', 'Compare Ha Giang Loop tours by motorbike, jeep and car. Check itineraries, prices and what is included in a private tour or a group of up to 8 guests.'],
  ['/journeys/private-tour', 'Plan a private Ha Giang Loop motorbike tour with your own guide. Compare 2, 3 and 4 day routes, overnight stays and riding options.'],
  ['/journeys/group-tour', 'Ride the Ha Giang Loop in a small group of up to 8 guests. Compare 3 and 4 day itineraries, Easy Rider options, prices and overnight stays.'],
  ['/journeys/car-tour', 'Travel the Ha Giang Loop by private car. Compare routes, stops, accommodation and prices for a mountain trip without riding a motorbike.'],
  ['/journeys/jeep-tour', 'See the Ha Giang Loop by jeep on a 3 day, 2 night tour. Check the day-by-day route, seating, overnight stops and what the price includes.'],
  ['/journeys/ha-giang-cao-bang', 'Combine the Ha Giang Loop with Cao Bang. Compare 5 and 6 day itineraries, mountain roads, waterfalls and overnight stops with Odyssey.'],
  ['/journeys/luxury-tour', 'Explore the luxury Ha Giang Loop itinerary, places to stay and riding options. Check prices and inclusions before planning your trip with Odyssey.'],
  ['/destinations', 'Plan your Ha Giang Loop stops with local guides to mountain passes, rivers, caves, waterfalls and villages across northern Vietnam.'],
  ['/gallery', 'See photos from the Ha Giang Loop, from mountain passes and village life to homestays and days on the road with Odyssey.'],
  ['/rentalbikes', 'Compare motorbikes for rent in Ha Giang City. Browse models, engine sizes and daily rental rates to choose a bike for your trip.'],
  ['/blog', 'Read practical Ha Giang Loop guides on routes, weather, costs and riding conditions, plus stories from villages along the way.'],
  ['/faq', 'Find answers about planning a Ha Giang Loop tour, preparing for a ride and booking with Odyssey in northern Vietnam.'],
  ['/contact', 'Contact Odyssey in Ha Giang City to ask about tour dates, routes, motorbike rentals or accommodation. Find our address and send an enquiry.'],
  ['/booking', 'Check bus routes, departure times, cabin options and room rates at Odyssey in Ha Giang City before or after your Ha Giang Loop tour.'],
  ['/terms', 'Read the terms and conditions for booking tours and services with Odyssey Ha Giang Loop.'],
]);

const clean = (text?: string) => (text || '').replace(/\s+/g, ' ').trim();
function summary(text: string) {
  if (text.length <= 180) return text;
  const part = text.slice(0, 180);
  const end = part.search(/[.!?](?=\s|$)(?!.*[.!?](?:\s|$))/);
  return end >= 80 ? part.slice(0, end + 1) : part.replace(/\s+\S*$/, '').replace(/[,;:.]+$/, '') + '…';
}

for (const place of destinations) {
  const text = clean(place.description) || place.blurb;
  descriptions.set('/destinations/' + place.slug, summary(text.startsWith(place.name) ? text : place.name + ' — ' + text));
}

export function articleDescription(post: Article) {
  const custom = clean(post.metaDescription);
  if (custom) return custom;
  const excerpt = clean(post.excerpt);
  if (excerpt && !/^(reviewed|written) by\b/i.test(excerpt)) return summary(excerpt);
  if (post.slug === 'small-group-ha-giang-loop-tour-how-it-works-what-it-costs-and-who-it-suits') {
    return 'See how a small group Ha Giang Loop tour works, what the price covers and whether a group of up to 8 guests suits your travel plans.';
  }
  return clean(post.title) ? summary(clean(post.title) + ' — A guide from Odyssey Ha Giang Loop.') : '';
}

const home = origin + '/';
const agencyId = home + '#agency';
const siteId = home + '#website';
function imageUrl(src?: string) {
  if (!src) return undefined;
  try {
    const image = new URL(src, home);
    return image.protocol === 'https:' ? image.href : undefined;
  } catch { return undefined; }
}
function iso(value?: string) {
  return value && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : undefined;
}

export function pageSeo(url: string, post?: Article, blogs?: string[]) {
  const path = new URL(url).pathname;
  const article = post && path === '/blog/' + post.slug ? post : undefined;
  const title = article ? articleTitle(article) : staticTitle(path);
  const description = article ? articleDescription(article) : descriptions.get(path);
  if (!title || !description) return undefined;
  const tour = tours.find(item => path === '/journeys/' + item.slug);
  const place = destinations.find(item => path === '/destinations/' + item.slug);
  const name = article?.title || place?.name || tour?.name || title;
  const graph: Record<string, unknown>[] = [];
  const agency = { '@type': 'TravelAgency', '@id': agencyId, name: brand.name, url: home, logo: home + 'logo/logo.webp' };
  if (path === '/') {
    graph.push({ ...agency, telephone: brand.phone, image: agency.logo, description,
      sameAs: ['https://www.facebook.com/odysseyhostel/', 'https://www.instagram.com/odyssey.hagiangloop/',
        'https://www.tripadvisor.com/Attraction_Review-g1544599-d26321485-Reviews-Ha_Giang_Odyssey_Hostel_Tours_Motorbike_Rental-Ha_Giang_Ha_Giang_Province.html'],
      address: { '@type': 'PostalAddress', streetAddress: brand.address, addressLocality: 'Ha Giang', addressCountry: 'VN' } });
    graph.push({ '@type': 'WebSite', '@id': siteId, url: home, name: brand.name, publisher: { '@id': agencyId } });
  }
  const section = article || path === '/blog' ? '/blog' : tour || path === '/journeys' ? '/journeys' : place || path === '/destinations' ? '/destinations' : '';
  const pageType = path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : path === '/gallery' ? 'ImageGallery' : section === path ? 'CollectionPage' : 'WebPage';
  const page: Record<string, unknown> = { '@type': pageType, '@id': url + '#webpage', url, name: title, description, inLanguage: 'en', isPartOf: { '@id': siteId } };
  graph.push(page);
  if (path !== '/') {
    const trail = [{ name: 'Home', item: home }];
    if (section && section !== path) trail.push({ name: section === '/blog' ? 'Blog' : section === '/journeys' ? 'Tours' : 'Destinations', item: origin + section });
    trail.push({ name, item: url });
    page.breadcrumb = { '@type': 'BreadcrumbList', itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, ...step })) };
  }
  if (path === '/booking') {
    page.mentions = [
      { '@type': 'Hostel', name: 'Odyssey Hostel', address: brand.address },
      { '@type': 'Hostel', name: 'Odyssey Hostel 2', address: 'No 88, Nguyen Trai Ward, Ha Giang City' },
    ];
  }
  if (article) {
    const datePublished = iso(article.publishedAt);
    const dateModified = iso(article.updatedAt);
    const review = clean(article.excerpt).match(/^Reviewed by ([\p{L} .’']+) - /u);
    if (review) page.reviewedBy = { '@type': 'Person', name: review[1].trim() };
    page.mainEntity = { '@type': 'BlogPosting', '@id': url + '#post', url, headline: article.title, description,
      mainEntityOfPage: { '@id': url + '#webpage' }, image: imageUrl(article.cover), articleSection: article.category,
      datePublished, dateModified: dateModified && (!datePublished || dateModified >= datePublished) ? dateModified : undefined,
      publisher: agency };
  } else if (tour || place) {
    // TourDetail displays the lowest price per traveller. Luxury uses a separate price table.
    const from = tour && tour.slug !== 'luxury-tour' ? getMinPrice(tour) : undefined;
    page.mainEntity = { '@type': tour ? 'TouristTrip' : 'TouristAttraction', '@id': url + '#entity', url, name, description,
      image: imageUrl(tour?.image || place?.image), provider: tour ? agency : undefined,
      offers: from && from > 0 ? { '@type': 'AggregateOffer', lowPrice: from, priceCurrency: 'VND', url } : undefined };
  } else if (section === path) {
    const slugs = path === '/blog' ? blogs : (path === '/journeys' ? tours : destinations).map(item => item.slug);
    if (slugs?.length) page.mainEntity = { '@type': 'ItemList', itemListOrder: 'https://schema.org/ItemListUnordered',
      itemListElement: slugs.map((slug, i) => ({ '@type': 'ListItem', position: i + 1, url: url + '/' + slug })) };
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return { title, description, json };
}
