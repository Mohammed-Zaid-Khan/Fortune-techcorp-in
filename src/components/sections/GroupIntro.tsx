import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { FadeUp } from "@/components/animation/FadeUp";
import { company, fortuneGroup } from "@/data/site";
import { liveUrl } from "@/data";

/** Section 10 - The Fortune Group. Short. The link renders only once the real URL is supplied. */
export function GroupIntro() {
  const url = liveUrl(fortuneGroup.website);
  return (
    <Section theme="light" id="group" aria-labelledby="group-title" className="!py-16 md:!py-32">
      <div className="container-site">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <SectionHeading as="h2" id="group-title" size="headline">
              Part of a larger vision. Built for a digital future.
            </SectionHeading>
          </div>
          <FadeUp className="col-span-4 flex flex-col items-start gap-8 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="text-lead text-fg-2">
              Fortune Techcorp is part of {company.group}, bringing technology, engineering and
              digital capabilities into a broader business ecosystem.
            </p>
            {url ? (
              <Button href={url} variant="solid">
                Explore {company.group}
              </Button>
            ) : (
              <PlaceholderTag status="placeholder">Fortune Group link pending</PlaceholderTag>
            )}
          </FadeUp>
        </div>
      </div>
    </Section>
  );
}
