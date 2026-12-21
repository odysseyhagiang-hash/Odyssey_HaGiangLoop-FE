import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useSeo } from '../hooks/useSeo';
import { useTetTheme } from '../hooks/useSiteSettings';
import { images } from '../lib/data';
import { Hero } from '../components/sections/Hero';
import { PopularTours } from '../components/sections/PopularTours';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { FeaturedDestinations } from '../components/sections/FeaturedDestinations';
import { Testimonials } from '../components/sections/Testimonials';
import { GalleryPreview } from '../components/sections/GalleryPreview';
import { FaqSection } from '../components/sections/FaqSection';
import { VideoSection } from '../components/sections/VideoSection';

export function Home() {
  useSeo({
    title: 'Odyssey Ha Giang | Small Group & Private Ha Giang Loop Tours',
    description:
      'Ride the Ha Giang Loop in northern Vietnam with local guides. Join a small group of up to 8 guests or plan a private tour by motorbike, jeep or car.',
    image: images.hero,
    disableSuffix: true
  });

  // Giao diện Tết: bật/tắt trong CRM → Settings; CSS ở src/styles/tet.css nằm trong .theme-tet
  const tet = useTetTheme();
  useEffect(() => {
    if (!tet) return;
    document.documentElement.classList.add('theme-tet');
    return () => document.documentElement.classList.remove('theme-tet');
  }, [tet]);

  return (
    <main id="main" className="w-full bg-canvas">
      <Hero />
      <nav aria-label="Compare Ha Giang Loop tours" className="bg-forest-900 px-5 py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <span className="font-semibold text-gold-300">Find your ride</span>
          {[
            ['/journeys/group-tour', 'Small group · 3 or 4 days'],
            ['/journeys/private-tour', 'Private · 2 to 4 days'],
            ['/journeys/car-tour', 'Car'],
            ['/journeys/jeep-tour', 'Jeep'],
            ['/journeys', 'Compare all tours and prices'],
          ].map(([to, label]) => (
            <Link key={to} to={to} className="py-2 underline underline-offset-4 hover:text-gold-300">{label}</Link>
          ))}
        </div>
      </nav>
      <PopularTours />
      <VideoSection />
      <WhyChooseUs />
      <FeaturedDestinations />
      <Testimonials />
      <GalleryPreview />
      <FaqSection />
    </main>
  );
}
