import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Visual } from "@/components/ui/Visual";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { TextReveal } from "@/components/animation/TextReveal";
import { FadeUp } from "@/components/animation/FadeUp";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ServiceNav } from "@/components/templates/ServiceNav";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { services } from "@/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software, enterprise solutions, web and mobile applications, AI, design and consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="The technology behind your next big move."
        lead="From the first idea to the final implementation, we help businesses design, develop and evolve their digital capabilities."
        seed={14}
      />

      <Section theme="light">
        <div className="container-site grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <ServiceNav items={services.map((s) => ({ slug: s.slug, title: s.title }))} />
          </div>

          <div className="col-span-4 flex flex-col gap-24 md:col-span-8 lg:col-span-8 lg:col-start-5 md:gap-32">
            {services.map((s, i) => (
              <article key={s.slug} id={s.slug} data-service={s.slug} className="group scroll-mt-28">
                <TransitionLink
                  href={`/services/${s.slug}`}
                  data-cursor="VIEW"
                  aria-label={`${s.title}: view service`}
                  className="block rounded-[28px]"
                >
                  <ImageReveal variant="clip" className="rounded-[28px]">
                    <ParallaxMedia amount={6} className="aspect-[16/10]">
                      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]">
                        <Visual media={s.visual} sizes="(min-width:1024px) 60vw, 100vw" />
                      </div>
                    </ParallaxMedia>
                  </ImageReveal>
                </TransitionLink>
                <div className="mt-6 flex flex-col gap-4">
                  <span className="label text-fg-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <TextReveal as="h2" className="font-display text-headline uppercase">
                    {s.title}
                  </TextReveal>
                  <FadeUp>
                    <p className="max-w-[48ch] text-lead text-fg-2">{s.short}</p>
                  </FadeUp>
                  <TransitionLink
                    href={`/services/${s.slug}`}
                    className="inline-flex w-fit items-center gap-2 text-nav font-medium underline-offset-4 hover:underline"
                  >
                    Explore {s.title}
                    <ArrowUpRight className="size-4" />
                  </TransitionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
