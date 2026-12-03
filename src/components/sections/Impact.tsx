import { SheetSection } from "@/components/animation/SheetSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { CountUp } from "@/components/animation/CountUp";
import { DrawLine } from "@/components/animation/DrawLine";
import { FadeUp } from "@/components/animation/FadeUp";
import { stats } from "@/data";
import { SHOW_PLACEHOLDERS } from "@/lib/config";

/**
 * Section 03 - impact. Arrives as a light "sheet" over the dark intro.
 * Only verified or brief-sourced figures count up; everything else shows
 * its descriptive statement. No statistic is ever invented.
 */
export function Impact() {
  return (
    <SheetSection theme="light" id="impact" aria-labelledby="impact-title" className="bg-bg-2">
      <div className="container-site flex flex-col gap-12 md:gap-24">
        <SectionHeading as="h2" id="impact-title" size="headline">
          Ideas built into real-world solutions.
        </SectionHeading>

        <div className="flex flex-col gap-10">
          <DrawLine className="bg-fg/30" />
          <FadeUp stagger className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {stats.filter((s) => s.status !== "placeholder" || SHOW_PLACEHOLDERS).map((s) => {
              const numeric = s.value !== undefined;
              return (
                <div key={s.id} data-fade-item className="flex flex-col gap-4">
                  <p className="label text-fg-2">{s.label}</p>
                  {numeric ? (
                    <>
                      <p className="font-display text-display leading-none tabular-nums">
                        <CountUp value={s.value!} suffix={s.suffix} />
                      </p>
                      <p className="max-w-[26ch] text-fg-2">{s.statement}</p>
                      <PlaceholderTag status={s.status}>Sample figure</PlaceholderTag>
                    </>
                  ) : (
                    <>
                      <p className="max-w-[18ch] font-display text-title">{s.statement}</p>
                      <PlaceholderTag status="placeholder">Add verified figure</PlaceholderTag>
                    </>
                  )}
                </div>
              );
            })}
          </FadeUp>
        </div>
      </div>
    </SheetSection>
  );
}
