import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animation/FadeUp";
import { getProjects } from "@/data";
import { cn } from "@/lib/utils";

/** Asymmetric editorial placement for the first four projects (single column on phones). */
const placement = [
  "lg:col-span-8",
  "lg:col-span-4 lg:mt-40",
  "lg:col-span-5 lg:-mt-12",
  "lg:col-span-7 lg:mt-12",
];

/** Section 06 - selected work. Real projects only; placeholders are tagged, never fabricated. */
export function SelectedWork() {
  const projects = getProjects().slice(0, 4);

  return (
    <Section theme="light" id="work" aria-labelledby="work-title">
      <div className="container-site flex flex-col gap-12 md:gap-24">
        <SectionHeading eyebrow="SELECTED WORK" as="h2" id="work-title" size="headline">
          Work that turns ideas into outcomes.
        </SectionHeading>

        {projects.length > 0 ? (
          <>
            <div className="grid-12 gap-y-12 md:gap-y-24">
              {projects.map((p, i) => (
                <div key={p.slug} className={cn("col-span-4 md:col-span-8", placement[i])}>
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
            <FadeUp>
              <Button href="/work" variant="solid" size="lg">
                See All Work
              </Button>
            </FadeUp>
          </>
        ) : (
          <FadeUp className="flex max-w-[52ch] flex-col items-start gap-6 border-t border-line pt-10">
            <p className="text-lead text-fg-2">
              Case studies are being prepared. In the meantime, our ventures show what we build
              and operate ourselves.
            </p>
            <Button href="/ventures" variant="solid">
              Explore Our Ventures
            </Button>
          </FadeUp>
        )}
      </div>
    </Section>
  );
}
