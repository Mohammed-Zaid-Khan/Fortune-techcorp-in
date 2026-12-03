import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Visual } from "@/components/ui/Visual";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { getIndustries } from "@/data";
import type { Industry } from "@/data/types";
import { cn } from "@/lib/utils";

function IndustryTile({ industry, className, aspect }: { industry: Industry; className?: string; aspect: string }) {
  return (
    <article className={cn("group relative", className)}>
      <TransitionLink
        href={`/industries/${industry.slug}`}
        data-cursor="EXPLORE"
        className="relative block overflow-hidden rounded-[20px] text-white md:rounded-[28px]"
        aria-label={`${industry.name}: explore`}
      >
        <ImageReveal variant="clip" className="rounded-[20px] md:rounded-[28px]">
          <ParallaxMedia amount={10} className={aspect}>
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]">
              <Visual media={industry.visual} sizes="(min-width:1024px) 60vw, 100vw" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          </ParallaxMedia>
        </ImageReveal>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:gap-6 sm:p-6 md:p-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-title uppercase">{industry.name}</h3>
            <p className="max-w-[42ch] text-white/85 transition-[opacity,transform] duration-500 ease-out-expo full:translate-y-3 full:opacity-0 full:group-focus-within:translate-y-0 full:group-focus-within:opacity-100 full:group-hover:translate-y-0 full:group-hover:opacity-100">
              {industry.short}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-white/70 transition-colors duration-[var(--dur-button)] group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}

/**
 * Section 07 - industries. Only industries backed by real work or an
 * established capability render (see data/industries.ts `supported`).
 */
export function Industries() {
  const list = getIndustries();
  const [lead, ...rest] = list;

  return (
    <Section theme="light" id="industries" aria-labelledby="industries-title" className="bg-bg-2">
      <div className="container-site flex flex-col gap-12 md:gap-24">
        <SectionHeading eyebrow="INDUSTRIES WE WORK WITH" as="h2" id="industries-title" size="headline">
          Technology designed around the way industries work.
        </SectionHeading>

        {lead && (
          <div className="grid-12 gap-y-6">
            <IndustryTile industry={lead} aspect="aspect-[1/1] sm:aspect-[4/3] md:aspect-[16/8]" className="col-span-4 md:col-span-8 lg:col-span-12" />
            {rest.map((ind, i) => (
              <IndustryTile
                key={ind.slug}
                industry={ind}
                aspect={i % 2 === 0 ? "aspect-[1/1] sm:aspect-[4/3] lg:aspect-[5/4]" : "aspect-[1/1] sm:aspect-[4/3] lg:aspect-[4/5]"}
                className={cn(
                  "col-span-4 md:col-span-4",
                  i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-24",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
