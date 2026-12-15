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
  authorName?: string;
  reviewedBy?: string;
  lastMajorAt?: string;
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
  ['/destinations/nho-que-canyon', 'See the Nho Que River below Ma Pi Leng Pass. Find out where the river runs between limestone cliffs and how to plan a stop on the Ha Giang Loop.'],
  ['/destinations/ma-pi-leng-pass', 'Follow Ma Pi Leng Pass between Dong Van and Meo Vac. Plan your stops for views of the mountains and the Nho Que River below.'],
  ['/destinations/quan-ba-heavens-gate', 'Stop at Quan Ba Heaven’s Gate for views across the valley and the Twin Mountains. Learn the local story behind their shape.'],
  ['/destinations/lung-khuy-cave', 'Explore the limestone chambers and stalactites of Lung Khuy Cave in Quan Ba. Find out when to visit and what to look for underground.'],
  ['/destinations/khau-lan-waterfall', 'Visit Khau Lan Waterfall in Quan Ba valley. See how the water drops over several tiers and plan a stop in the mountains of Ha Giang.'],
  ['/destinations/lung-tam-weaving-village', 'Visit Lung Tam Weaving Village in Ha Giang to learn how Hmong artisans turn flax into linen and weave traditional textiles by hand.'],
  ['/destinations/yen-minh-town', 'Plan a stop in Yen Minh Town between the mountain passes of Ha Giang. Explore the valley and learn about life in the surrounding villages.'],
  ['/destinations/tham-ma-pass', 'Find the winding bends of Tham Ma Pass on the Ha Giang Loop. Learn where the pass sits on the route and when to stop for a view.'],
  ['/destinations/hmong-kings-palace', 'Visit the Hmong King’s Palace in Dong Van. Discover its stone entrance, wooden buildings and the history of the family who lived here.'],
  ['/destinations/lung-cu-flag-point', 'Plan a visit to Lung Cu Flag Tower in Dong Van and see the villages and mountain ridges near Vietnam’s northern border.'],
  ['/destinations/vietnam-north-point', 'Visit Vietnam’s North Point in Dong Van for views of the Nho Que River and the mountain landscape along the northern border.'],
  ['/destinations/dong-van-ancient-town', 'Walk through Dong Van Ancient Town on the Ha Giang Loop. Find old houses, cafés and a local market in the heart of the karst plateau.'],
  ['/destinations/ban-an-stream-ngoc-long', 'Explore Ban An Stream in Ngoc Long, where clear green water runs through mountain forest. Check when to visit on your Ha Giang trip.'],
  ['/destinations/du-gia-valley', 'Plan a stop in Du Gia Village among rice fields and mountain slopes. See what to do in the valley and when to visit on the Ha Giang Loop.'],
  ['/destinations/du-gia-waterfall', 'Visit Du Gia Waterfall on the Ha Giang Loop. Learn about its natural pools, surrounding forest and the best season to plan a stop.'],
  ['/terms', 'Read the terms and conditions for booking tours and services with Odyssey Ha Giang Loop.'],
]);

const clean = (text?: string) => (text || '').replace(/\s+/g, ' ').trim();
function summary(text: string) {
  if (text.length <= 180) return text;
  const part = text.slice(0, 180);
  const end = part.search(/[.!?](?=\s|$)(?!.*[.!?](?:\s|$))/);
  // Prefer a complete sentence over cutting a useful phrase in half.
  if (end < 80) {
    const next = text.slice(80, 240).search(/[.!?](?=\s|$)/);
    if (next >= 0) return text.slice(0, 81 + next);
    if (text.length <= 220) return text;
    if (end >= 55) return part.slice(0, end + 1);
  }
  return end >= 80 ? part.slice(0, end + 1) : part.replace(/\s+\S*$/, '').replace(/[,;:.]+$/, '') + '…';
}

for (const place of destinations) {
  if (descriptions.has('/destinations/' + place.slug)) continue;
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
export function iso(value?: string) {
  return value && Number.isFinite(Date.parse(value)) ? new Date(Date.parse(value) + 7 * 3600000).toISOString().replace('Z', '+07:00') : undefined;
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
  const agency = { '@type': 'TravelAgency', '@id': agencyId, name: brand.name, url: home, logo: home + 'logo/logo.webp',
    telephone: brand.phone, address: { '@type': 'PostalAddress', streetAddress: brand.address, addressLocality: 'Ha Giang', addressCountry: 'VN' } };
  if (path === '/') {
    graph.push({ ...agency, image: agency.logo, description,
      sameAs: ['https://www.facebook.com/odysseyhostel/', 'https://www.instagram.com/odyssey.hagiangloop/',
        'https://www.tripadvisor.com/Attraction_Review-g1544599-d26321485-Reviews-Ha_Giang_Odyssey_Hostel_Tours_Motorbike_Rental-Ha_Giang_Ha_Giang_Province.html'] });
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
    const dateModified = iso(article.lastMajorAt || article.updatedAt);
    if (article.reviewedBy?.trim()) page.reviewedBy = { '@type': 'Person', name: article.reviewedBy.trim() };
    page.mainEntity = { '@type': 'BlogPosting', '@id': url + '#post', url, headline: article.title, description,
      mainEntityOfPage: { '@id': url + '#webpage' }, image: imageUrl(article.cover), articleSection: article.category,
      datePublished, dateModified: dateModified && (!datePublished || dateModified >= datePublished) ? dateModified : undefined,
      author: article.authorName?.trim() ? { '@type': 'Person', name: article.authorName.trim() } : undefined,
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
