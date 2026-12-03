import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { NodeField } from "@/components/brand/NodeField";
import { FadeUp } from "@/components/animation/FadeUp";
import { TextReveal } from "@/components/animation/TextReveal";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  seed?: number;
  children?: ReactNode;
}

/** Light editorial hero shared by internal pages: node-field backdrop, masked h1, lead. */
export function PageHero({ eyebrow, title, lead, seed = 3, children }: PageHeroProps) {
  return (
    <Section
      theme="light"
      padded={false}
      aria-labelledby="page-title"
      className="isolate flex min-h-[56svh] flex-col justify-end overflow-hidden pb-12 pt-28 md:min-h-[72svh] md:pb-20 md:pt-36"
    >
      <NodeField className="absolute inset-0 -z-10 size-full text-fg/[0.08]" seed={seed} count={28} />
      <div className="container-site flex flex-col gap-8">
        {eyebrow && (
          <FadeUp y={12}>
            <p className="label text-fg-2">{eyebrow}</p>
          </FadeUp>
        )}
        <TextReveal
          as="h1"
          id="page-title"
          on="load"
          delay={0.1}
          className="max-w-[15em] font-display text-display uppercase"
        >
          {title}
        </TextReveal>
        {lead && (
          <FadeUp delay={0.45}>
            <p className="max-w-[52ch] text-lead text-fg-2">{lead}</p>
          </FadeUp>
        )}
        {children}
      </div>
    </Section>
  );
}
