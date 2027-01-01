import { useSeo } from '../hooks/useSeo';
import { faqs, images } from '../lib/data';
import { PageHero } from '../components/layout/PageHero';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { Container, Section } from '../components/ui/Section';

export function Faq() {
  useSeo({
    title: 'FAQ',
    description:
      'Everything travellers ask before a Ha Giang journey: riding experience, seasons, accommodation, dietary needs, deposits and transport from Hanoi.',
    image: images.tourPhoto,
  });

  return (
    <main id="main" className="w-full bg-canvas">
      <PageHero
        eyebrow="Good to know"
        title="Questions, answered plainly"
        description="No small print games. If something here is unclear, a guide will answer you directly, usually the same day."
        image={images.tourPhoto}
        imageAlt="Photographer standing on a rocky overlook above a river gorge"
      />

      <Section tone="canvas">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <h2 className="font-display text-[1.75rem] leading-snug sm:text-[2.15rem]">
                Frequently asked questions
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <Accordion
                className="mt-7"
                items={faqs}
                defaultOpenId={faqs[0]?.id}
              />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-12 rounded-4xl bg-forest-900 p-8 text-white">
                <h2 className="font-display text-xl">Still unsure?</h2>

                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Fifteen minutes on a call usually settles more than an hour
                  of reading.
                </p>

                <Button to="/contact" variant="gold" size="sm" className="mt-6">
                  Book a call
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
