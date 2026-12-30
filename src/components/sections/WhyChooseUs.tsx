import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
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

const getVisibleCount = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
};

export function WhyChooseUs() {
  const tet = useTetTheme();

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);

  const [visibleCount, setVisibleCount] = useState(() =>
    getVisibleCount()
  );
  const [index, setIndex] = useState(() => getVisibleCount());
  const [step, setStep] = useState(0);
  const [locked, setLocked] = useState(false);
  const [animated, setAnimated] = useState(true);

  const carouselFeatures = useMemo(
    () => [
      ...features.slice(-visibleCount),
      ...features,
      ...features.slice(0, visibleCount),
    ],
    [visibleCount]
  );

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(getVisibleCount());
    };

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  useEffect(() => {
    setAnimated(false);
    setIndex(visibleCount);

    requestAnimationFrame(() => {
      setAnimated(true);
    });
  }, [visibleCount]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const card = track?.querySelector<HTMLElement>(
        "[data-carousel-card]"
      );

      if (!track || !card) return;

      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };

    measure();
    window.addEventListener("resize", measure);

    return () => {
      window.removeEventListener("resize", measure);
    };
  }, [visibleCount]);

  const move = (direction: -1 | 1) => {
    if (locked || !step) return;

    setLocked(true);
    setIndex((current) => current + direction);
  };

  const handleTransitionEnd = () => {
    if (index >= features.length + visibleCount) {
      setAnimated(false);
      setIndex(visibleCount);

      requestAnimationFrame(() => {
        setAnimated(true);
      });
    }

    if (index < visibleCount) {
      setAnimated(false);
      setIndex(features.length + visibleCount - 1);

      requestAnimationFrame(() => {
        setAnimated(true);
      });
    }

    setLocked(false);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;

    const distance = event.clientX - pointerStart.current;

    if (Math.abs(distance) > 45) {
      move(distance < 0 ? 1 : -1);
    }

    pointerStart.current = null;
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
  };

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
              <span className="italic text-forest-500">moment</span>{" "}
              we give time to.
            </>
          }
          description="At Odyssey, we don't just take you around Ha Giang. We help you discover its people, culture and hidden beauty – with care, authenticity and a sense of adventure."
        />

        <div className="mt-14 rounded-4xl border border-ink/[0.08] bg-ink/[0.04] p-2 sm:p-3">
          <div className="relative rounded-[1.75rem] bg-canvas p-4 sm:p-6">
            <div
              ref={viewportRef}
              className="overflow-hidden touch-pan-y"
              aria-live="polite"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
            >
              <div
                ref={trackRef}
                onTransitionEnd={handleTransitionEnd}
                className="flex gap-6"
                style={{
                  transform: `translate3d(-${index * step}px, 0, 0)`,
                  transition: animated
                    ? "transform 420ms cubic-bezier(.22,.61,.36,1)"
                    : "none",
                }}
              >
                {carouselFeatures.map((feature, cardIndex) => {
                  const Icon =
                    iconMap[feature.icon] ?? CompassIcon;

                  return (
                    <article
                      key={`${feature.id}-${cardIndex}`}
                      data-carousel-card
                      className="group min-w-0 rounded-[1.5rem] border border-ink/[0.08] bg-canvas p-6 sm:p-8"
                      style={{
                        flex: `0 0 calc((100% - ${
                          (visibleCount - 1) * 24
                        }px) / ${visibleCount})`,
                      }}
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-forest-500/15 bg-forest-50 text-forest-500 transition-all duration-500 group-hover:bg-forest-500 group-hover:text-white">
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5"
                        />
                      </span>

                      <p className="mt-5 text-[11px] font-medium uppercase tracking-widest2 text-forest-500">
                        Why travel with us
                      </p>

                      <h3 className="mt-3 font-display text-xl leading-snug sm:text-2xl">
                        {feature.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                        {feature.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={locked || step === 0}
                aria-label="Nội dung trước"
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-forest-500 hover:text-forest-500 disabled:opacity-40"
              >
                <ChevronLeftIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              </button>

              <button
                type="button"
                onClick={() => move(1)}
                disabled={locked || step === 0}
                aria-label="Nội dung tiếp theo"
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-forest-500 hover:text-forest-500 disabled:opacity-40"
              >
                <ChevronRightIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              </button>
            </div>
          </div>
        </div>
      </Container>

      {tet && <TetOrnaments group="why" />}
    </Section>
  );
}
