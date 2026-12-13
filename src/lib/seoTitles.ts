import { brand, destinations } from './data';

const titles = new Map<string, string>([
  ['/', 'Odyssey Ha Giang | Small Group & Private Ha Giang Loop Tours'],
  ['/about', 'About Odyssey Ha Giang Loop | Our Local Team'],
  ['/journeys', 'Ha Giang Loop Tours by Motorbike, Jeep and Car | Odyssey'],
  ['/journeys/private-tour', 'Private Ha Giang Loop Motorbike Tours | Odyssey'],
  ['/journeys/group-tour', 'Small Group Ha Giang Loop Tours – Max 8 Guests | Odyssey'],
  ['/journeys/car-tour', 'Ha Giang Loop by Private Car | Odyssey'],
  ['/journeys/jeep-tour', 'Ha Giang Loop Jeep Tour – 3 Days 2 Nights | Odyssey'],
  ['/journeys/ha-giang-cao-bang', 'Ha Giang to Cao Bang Tours – 5 or 6 Days | Odyssey'],
  ['/journeys/luxury-tour', 'Luxury Ha Giang Loop Tours | Odyssey'],
  ['/destinations', 'Ha Giang Loop Destinations and Highlights | Odyssey'],
  ['/gallery', 'Ha Giang Loop Photo Gallery | Odyssey'],
  ['/rentalbikes', 'Ha Giang Motorbike Rentals and Prices | Odyssey'],
  ['/blog', 'Ha Giang Loop Travel Guides and Tips | Odyssey Blog'],
  ['/faq', 'Ha Giang Loop Tour FAQs | Odyssey'],
  ['/contact', 'Contact Odyssey Ha Giang Loop | Tour Enquiries'],
  ['/booking', 'Ha Giang Bus Tickets and Rooms | Odyssey'],
  ['/terms', 'Terms and Conditions | Odyssey Ha Giang Loop'],
]);

for (const destination of destinations) {
  titles.set('/destinations/' + destination.slug, destination.name + ' · ' + brand.name);
}

export function staticTitle(pathname: string) {
  return titles.get(pathname);
}

export function articleTitle(post: { title: string; seoTitle?: string }) {
  return post.seoTitle?.trim() || post.title.trim() + ' · ' + brand.name;
}
