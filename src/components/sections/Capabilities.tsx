import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Visual } from "@/components/ui/Visual";
import { StickyStack } from "@/components/animation/StickyStack";
import { FadeUp } from "@/components/animation/FadeUp";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { capabilities } from "@/data";
import type { Capability } from "@/data/types";
import { cn } from "@/lib/utils";

/** Three compositions, rotated, so the six cards never share one layout. */
const layouts = ["left", "bottom", "right"] as const;

const indexAccents = [
  "text-brand-yellow",
  "text-brand-orange",
  "text-brand-green",
  "text-brand-blue",
  "text-brand-purple",
  "text-brand-yellow",
] as const;

function CapabilityCard({ c, i }: { c: Capability; i: number }) {
  const layout = layouts[i % 3];
  return (
    <article
      data-theme="dark"
      className="group relative isolate flex min-h-[22rem] overflow-hidden rounded-[20px] text-white sm:min-h-[26rem] md:h-[min(64svh,36rem)] md:rounded-[28px]"
    >
      <div className="absolute inset-0 -z-10 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]">
        <Visual
          media={{ alt: `${c.title} artwork`, art: c.art, status: "placeholder" }}
          sizes="(min-width:1024px) 90vw, 100vw"
        />
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10",
          layout === "left" && "bg-gradient-to-r from-black/75 via-black/35 to-transparent",
          layout === "right" && "bg-gradient-to-l from-black/75 via-black/35 to-transparent",
          layout === "bottom" && "bg-gradient-to-t from-black/80 via-black/20 to-black/10",
        )}
      />

      <div
        className={cn(
          "flex w-full gap-6 p-5 sm:p-7 md:p-10",
          layout === "left" && "flex-col justify-between md:max-w-[52%]",
          layout === "right" && "flex-col justify-between md:ml-auto md:max-w-[52%] md:items-end md:text-right",
          layout === "bottom" && "flex-col justify-between",
        )}
      >
        <span className={cn("font-display text-[clamp(2.25rem,6vw,5rem)] leading-none tracking-[-0.04em]", indexAccents[i % indexAccents.length])}>
          {c.index}
        </span>
        <div
          className={cn(
            "flex flex-col gap-4",
            layout === "bottom" && "md:flex-row md:items-end md:justify-between md:gap-10",
          )}
        >
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-title uppercase">
              <TransitionLink href={c.href} className="after:absolute after:inset-0 after:content-['']">
                {c.title}
              </TransitionLink>
            </h3>
            <p className="max-w-[40ch] text-white/80">{c.description}</p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-white/70 transition-colors duration-[var(--dur-button)] group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent"
          >
            <ArrowUpRight className="size-5 transition-transform duration-[var(--dur-button)] ease-out-expo group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Section 05 - capabilities as sticky stacking cards. */
export function Capabilities() {
  return (
    <Section theme="light" id="capabilities" aria-labelledby="capabilities-title" className="bg-bg-2">
      <div className="container-site flex flex-col gap-12 md:gap-24">
        <SectionHeading eyebrow="OUR CAPABILITIES" as="h2" id="capabilities-title" size="headline">
          From complex challenges to working digital solutions.
        </SectionHeading>

        <StickyStack>
          {capabilities.map((c, i) => (
            <CapabilityCard key={c.id} c={c} i={i} />
          ))}
        </StickyStack>

        <FadeUp>
          <Button href="/contact" variant="solid" size="lg">
            Discuss Your Project
          </Button>
        </FadeUp>
      </div>
    </Section>
  );
}
