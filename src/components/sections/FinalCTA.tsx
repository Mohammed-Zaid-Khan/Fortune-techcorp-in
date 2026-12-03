import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animation/FadeUp";
import { TextReveal } from "@/components/animation/TextReveal";
import { ConvergeLines } from "@/components/animation/ConvergeLines";

interface FinalCTAProps {
  heading?: string;
  body?: string;
}

/** Section 11 - final call to action. Reused at the foot of every internal page. */
export function FinalCTA({
  heading = "Let's build what's next.",
  body = "Whether you're developing a digital product, modernizing your business or exploring a technology partnership, let's start a conversation.",
}: FinalCTAProps) {
  return (
    <Section theme="light" id="contact-cta" aria-labelledby="cta-title" className="overflow-hidden bg-bg-2">
      <div className="container-site">
        <div className="grid-12 items-center gap-y-12">
          <div className="col-span-4 flex flex-col gap-10 md:col-span-8 lg:col-span-7">
            <TextReveal as="h2" id="cta-title" className="font-display text-display uppercase">
              {heading}
            </TextReveal>
            <FadeUp delay={0.1} className="flex max-w-[48ch] flex-col gap-10">
              <p className="text-lead text-fg-2">{body}</p>
              <div className="flex flex-wrap gap-3">
                <Button href="/contact" variant="accent" size="lg">
                  Start a Project
                </Button>
                <Button href="/contact#form" variant="outline" size="lg">
                  Get in Touch
                </Button>
              </div>
            </FadeUp>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-3 lg:col-span-5 lg:col-start-8">
            <ConvergeLines />
          </div>
        </div>
      </div>
    </Section>
  );
}
