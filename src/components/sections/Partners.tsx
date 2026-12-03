import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { Marquee } from "@/components/animation/Marquee";
import { FadeUp } from "@/components/animation/FadeUp";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { verifiedClients, verifiedTestimonials } from "@/data";

/**
 * Section 09 - clients and partners.
 * Verified logos run in a slow marquee and verified testimonials in a
 * slider. With neither, the section stays understated and points at the
 * completed work instead. Nothing here is ever invented.
 */
export function Partners() {
  const clients = verifiedClients();
  const testimonials = verifiedTestimonials();
  const hasProof = clients.length > 0 || testimonials.length > 0;

  return (
    <Section theme="light" id="partners" aria-labelledby="partners-title" className="bg-bg-2">
      <div className="container-site flex flex-col gap-12 md:gap-20">
        <SectionHeading as="h2" id="partners-title" size="headline">
          Built through collaboration. Trusted through execution.
        </SectionHeading>

        {!hasProof && (
          <FadeUp className="flex max-w-[52ch] flex-col items-start gap-8">
            <p className="text-lead text-fg-2">
              The clearest proof of how we work is what we have built and now operate. Explore the
              ventures and projects behind the name.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/ventures" variant="accent">
                Explore Ventures
              </Button>
              <Button href="/work" variant="outline">
                View Our Work
              </Button>
            </div>
          </FadeUp>
        )}

        {testimonials.length > 0 && <TestimonialSlider items={testimonials} />}
        {hasProof && (
          <PlaceholderTag status="placeholder">Sample clients and quotes: replace with verified ones</PlaceholderTag>
        )}
      </div>

      {clients.length > 0 && (
        <div className="mt-16 md:mt-24">
          <Marquee speed={60} gap="5rem" className="text-fg-2">
            {clients.map((c) =>
              c.logo?.src ? (
                <Image
                  key={c.name}
                  src={c.logo.src}
                  alt={c.name}
                  width={c.logo.width ?? 140}
                  height={c.logo.height ?? 48}
                  className="h-10 w-auto opacity-70"
                />
              ) : (
                <span key={c.name} className="font-display text-title whitespace-nowrap">
                  {c.name}
                </span>
              ),
            )}
          </Marquee>
        </div>
      )}
    </Section>
  );
}
