import { Section } from "@/components/ui/Section";
import { Visual } from "@/components/ui/Visual";
import { FadeUp } from "@/components/animation/FadeUp";
import { TextReveal } from "@/components/animation/TextReveal";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";

/** Section 02 - who we are. Heading left, copy right, full-width mask-expanding visual below. */
export function AboutIntro() {
  return (
    <Section theme="light" id="about-intro" aria-labelledby="about-intro-title">
      <div className="container-site">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-7">
            <FadeUp y={12}>
              <p className="label text-fg-2">WHO WE ARE</p>
            </FadeUp>
            <TextReveal
              as="h2"
              id="about-intro-title"
              mode="words"
              className="font-display text-headline uppercase"
            >
              Technology is more than what we build. It&apos;s what we make possible.
            </TextReveal>
          </div>

          <div className="col-span-4 flex flex-col gap-6 text-fg-2 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:pt-14">
            <TextReveal as="p" className="text-body">
              Fortune Techcorp is the technology and digital solutions company of The Fortune Group.
              We bring together strategy, design and engineering to build software, digital
              platforms and technology-driven businesses.
            </TextReveal>
            <TextReveal as="p" className="text-body" delay={0.12}>
              From enterprise solutions to independent product ventures, we turn ideas into
              practical digital experiences.
            </TextReveal>
          </div>
        </div>
      </div>

      <div className="mt-12 md:mt-24">
        <ImageReveal variant="expand" inset={9} radius={32}>
          <ParallaxMedia amount={8} className="aspect-[4/3] md:aspect-[16/8]">
            <Visual
              media={{
                alt: "Connected digital systems rendered as a node structure",
                art: "structure",
                status: "placeholder",
              }}
            />
          </ParallaxMedia>
        </ImageReveal>
      </div>
    </Section>
  );
}
