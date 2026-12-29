import { motion } from "framer-motion";
import { useState } from "react";
import {
  BedDoubleIcon,
  CalendarCheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CompassIcon,
  LeafIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import { features } from "../../lib/data";
import { Container, Section, SectionHeading } from "../ui/Section";
import { useTetTheme } from "../../hooks/useSiteSettings";
import { TetOrnaments } from "../tet/TetOrnaments";
const iconMap: Record<string, any> = {
  compass: CompassIcon,
  users: UsersIcon,
  bed: BedDoubleIcon,
  shield: ShieldCheckIcon,
  leaf: LeafIcon,
  calendar: CalendarCheckIcon,
};
export function WhyChooseUs() {
  const tet = useTetTheme();
  const [activeFeature, setActiveFeature] = useState(0);
  const currentFeature = features[activeFeature];
  const CurrentIcon = iconMap[currentFeature.icon] ?? CompassIcon;

  const showPrevious = () =>
    setActiveFeature((index) => (index - 1 + features.length) % features.length);
  const showNext = () =>
    setActiveFeature((index) => (index + 1) % features.length);

  return (
    <Section
      tone="transparent"
      aria-labelledby="why-title"
      className={tet ? "tet-why-section" : undefined}
    >
      <Container>
        <SectionHeading
          id="why-title"
          eyebrow="Why travel with us"
          title={
            <>
              The difference is in the{" "}
              <span className="italic text-forest-500">moment</span> we give time to.
            </>
          }
          description="At Odyssey, we don't just take you around Ha Giang. We help you discover its people, culture and hidden beauty – with care, authenticity and a sense of adventure."
        />

        <div className="mt-14 rounded-4xl border border-ink/[0.08] bg-ink/[0.04] p-2 sm:p-3">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-canvas">
            <motion.article
              key={currentFeature.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group min-h-[290px] p-8 sm:min-h-[310px] sm:p-12 lg:p-16"
              aria-live="polite"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-forest-500/15 bg-forest-50 text-forest-500 transition-all duration-500 ease-editorial group-hover:bg-forest-500 group-hover:text-white">
                <CurrentIcon aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="mt-6 text-[11px] font-medium uppercase tracking-widest2 text-forest-500">
                {String(activeFeature + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 max-w-2xl font-display text-2xl leading-snug sm:text-3xl">
                {currentFeature.title}
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft sm:text-base">
                {currentFeature.description}
              </p>
            </motion.article>

            <div className="flex items-center justify-between border-t border-ink/[0.08] px-6 py-4 sm:px-10">
              <div className="flex items-center gap-2" aria-label="Chọn nội dung">
                {features.map((feature, index) => (
                  <button
                    key={feature.id}
                    type="button"
                    aria-label={`Xem nội dung ${index + 1}: ${feature.title}`}
                    aria-current={index === activeFeature ? "true" : undefined}
                    onClick={() => setActiveFeature(index)}
                    className={`h-2 rounded-full transition-all ${index === activeFeature ? "w-8 bg-forest-500" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Nội dung trước"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-forest-500 hover:text-forest-500"
                >
                  <ChevronLeftIcon aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Nội dung tiếp theo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-forest-500 hover:text-forest-500"
                >
                  <ChevronRightIcon aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
      {tet && <TetOrnaments group="why" />}
    </Section>
  );
}
