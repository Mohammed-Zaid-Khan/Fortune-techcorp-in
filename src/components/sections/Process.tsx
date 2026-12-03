"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { processStages } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Visual } from "@/components/ui/Visual";

/**
 * Section 08 - how we work.
 * Sticky left column (heading, big stage number, visual) + scrolling stages
 * on the right. A vertical line fills with scroll; the stage nearest the
 * viewport centre becomes active, which swaps the number and visual.
 * Phones: stages flow vertically, each carrying its own visual.
 */
export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const ol = list.current;
      const bar = fill.current;
      if (!ol || !bar) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        gsap.fromTo(
          bar,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ol, start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
      });
      // Active stage: independent of motion preference (it is state, not animation).
      gsap.utils.toArray<HTMLElement>("[data-stage]", ol).forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Section theme="light" id="process" aria-labelledby="process-title">
      <div ref={root} className="container-site">
        <div className="grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="flex flex-col gap-10 lg:sticky lg:top-32">
              <SectionHeading eyebrow="OUR APPROACH" as="h2" id="process-title" size="headline">
                A clear process. Thoughtful execution. Measurable outcomes.
              </SectionHeading>

              <div className="hidden lg:block" aria-hidden="true">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                  {processStages.map((s, i) => (
                    <div
                      key={s.index}
                      className={cn(
                        "absolute inset-0 transition-[opacity,transform] duration-[var(--dur-image)] ease-out-expo",
                        i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
                      )}
                    >
                      <Visual media={{ alt: s.title, art: s.art, status: "placeholder" }} sizes="40vw" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 h-[1em] overflow-hidden font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em]">
                  <div
                    className="transition-transform duration-[var(--dur-image)] ease-out-expo"
                    style={{ transform: `translateY(-${active * 100}%)` }}
                  >
                    {processStages.map((s) => (
                      <div key={s.index} className="h-[1em]">
                        {s.index}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line">
              <div ref={fill} className="h-full w-[2px] origin-top scale-y-0 bg-brand-orange" />
            </div>
            <ol ref={list} className="flex flex-col">
              {processStages.map((s, i) => (
                <li
                  key={s.index}
                  data-stage
                  aria-current={i === active ? "step" : undefined}
                  className="flex flex-col gap-6 py-8 pl-6 sm:py-10 sm:pl-8 md:pl-12 lg:min-h-[62svh] lg:justify-center"
                >
                  <div
                    className={cn(
                      "flex flex-col gap-4 transition-opacity duration-500",
                      i === active ? "opacity-100" : "lg:opacity-35",
                    )}
                  >
                    <span className="label text-fg-2 tabular-nums">{s.index}</span>
                    <h3 className="font-display text-title uppercase">{s.title}</h3>
                    <p className="max-w-[38ch] text-lead text-fg-2">{s.description}</p>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] md:rounded-[28px] lg:hidden" aria-hidden="true">
                    <Visual media={{ alt: s.title, art: s.art, status: "placeholder" }} sizes="90vw" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
