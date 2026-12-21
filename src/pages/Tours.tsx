import { useMemo, useState } from 'react';
import { useSeo } from '../hooks/useSeo';
import { images, tours } from '../lib/data';
import type { Tour } from '../lib/types';
import { cn } from '../lib/utils';
import { PageHero } from '../components/layout/PageHero';
import { TourCard } from '../components/cards/TourCard';
import { Button } from '../components/ui/Button';
import { Stagger } from '../components/ui/Reveal';
import { Container, Section } from '../components/ui/Section';

const styles: (Tour['style'] | 'All')[] = ['All', 'Private', 'Group', 'Expedition', 'Luxury', 'Car', 'Jeep'];

export function Tours() {
  useSeo({
    title: 'Journeys',
    description:
      'Guided tour types across the Ha Giang Loop: Private Tour, Group Tour, Car Tour, Jeep Tour, and Ha Giang — Cao Bang Expedition.',
    image: images.tourClassic
  });

  const [filter, setFilter] = useState<(typeof styles)[number]>('All');
  const visible = useMemo(
    () => filter === 'All' ? tours : tours.filter((tour) => tour.style === filter),
    [filter]
  );

  return (
    <main id="main" className="w-full bg-canvas">
      <PageHero
        eyebrow="Our journeys"
        title="Compare Ha Giang Loop tours"
        description="Join a group of up to eight guests, take a private motorbike tour or travel by car or Jeep. Open a tour to compare routes, prices and overnight stays."
        image={images.tourClassic}
        imageAlt="A rider on a narrow cliffside road above a river canyon in northern Vietnam" />


      <Section tone="canvas">
        <Container>
          <div className="mb-8 grid gap-6 text-sm leading-relaxed text-ink-soft md:grid-cols-2">
            <div>
              <h2 className="mb-2 font-display text-2xl text-ink">Compare the same trip</h2>
              Choose the same number of nights and the same riding option. Check whether the price covers one guest
              or your whole party. Allow separately for your journey from Hanoi to Ha Giang.
            </div>
            <div>
              <h2 className="mb-2 font-display text-2xl text-ink">How to book</h2>
              Open your preferred tour and select Book now. Send your start date, number of travellers and room
              preference. Our team will confirm availability and the total for your group.
            </div>
          </div>
          <div
            role="group"
            aria-label="Filter journeys by style"
            className="flex flex-wrap gap-2 border-b border-ink/10 pb-8">

            {styles.map((style) =>
              <button
                key={style}
                type="button"
                onClick={() => setFilter(style)}
                aria-pressed={filter === style}
                className={cn(
                  'rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-500 ease-editorial',
                  filter === style ?
                    'border-forest-500 bg-forest-500 text-white' :
                    'border-ink/12 text-ink-soft hover:border-forest-500/40 hover:text-ink'
                )}>

                {style}
              </button>
            )}
          </div>

          <p className="mt-8 text-sm text-ink-muted" role="status">
            Showing {visible.length} {visible.length === 1 ? 'journey' : 'journeys'}
          </p>

          <Stagger key={filter} className="mt-8 grid gap-8 lg:grid-cols-2">
            {visible.map((tour) =>
              <TourCard key={tour.slug} tour={tour} />
            )}
          </Stagger>

          {visible.length === 0 &&
            <p className="mt-16 rounded-4xl border border-dashed border-ink/15 p-12 text-center text-sm text-ink-soft">
              No journeys in this style right now. Try another filter, or ask us to build one.
            </p>
          }
        </Container>
      </Section>

      <Section tone="canvas" className="text-center">
        <Container>
          <h2 className="font-display text-3xl text-ink">Have a route in mind?</h2>
          <p className="mx-auto mb-6 mt-3 max-w-xl text-ink-soft">Tell us where you want to stop and when you need to be back in Ha Giang.</p>
          <Button to="/contact?topic=book-private-tour" variant="gold">Plan a private tour</Button>
        </Container>
      </Section>

    </main>);

}
