import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VentureCard } from "@/components/ui/VentureCard";
import { HorizontalScroll } from "@/components/animation/HorizontalScroll";
import { ventures } from "@/data";

const panel = "flex shrink-0 items-center calm:snap-center full:h-full";

/**
 * Section 04 - ventures. Desktop: pinned horizontal portfolio (vertical
 * scroll drives horizontal travel; drag also scrubs). Tablet/phone:
 * a native swipeable snap row, no scroll-jacking.
 */
export function VenturesRail({ intro = true }: { intro?: boolean }) {
  return (
    <Section theme="light" padded={false} id="ventures" aria-labelledby="ventures-title">
      <HorizontalScroll
        cursorLabel="DRAG"
        trackClassName="gap-4 sm:gap-5 full:gap-8 calm:py-14 sm:calm:py-20 calm:pl-[var(--gutter)] calm:pr-[var(--gutter)] full:pl-[var(--gutter)] full:pr-[var(--gutter)]"
        overlay={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-8 hidden h-[2px] bg-line full:block"
          >
            <div className="h-full origin-left scale-x-[var(--h-progress,0)] bg-fg" />
          </div>
        }
      >
        {intro && (
          <div className={`${panel} w-[86vw] sm:w-[82vw] md:w-[60vw] lg:w-[44vw] full:pr-10`}>
            <div className="flex flex-col gap-8">
              <SectionHeading
                eyebrow="OUR VENTURES"
                as="h2"
                id="ventures-title"
                size="headline"
                lead="We develop and grow independent technology ventures designed to solve real-world business challenges."
              >
                We don&apos;t just build software. We build technology businesses.
              </SectionHeading>
            </div>
          </div>
        )}
        {ventures.map((v) => (
          <div
            key={v.slug}
            id={v.kind === "future" ? "future-ventures" : undefined}
            className={`${panel} w-[86vw] sm:w-[82vw] md:w-[78vw] lg:w-[68vw] full:w-[62vw]`}
          >
            <VentureCard venture={v} />
          </div>
        ))}
      </HorizontalScroll>
    </Section>
  );
}
