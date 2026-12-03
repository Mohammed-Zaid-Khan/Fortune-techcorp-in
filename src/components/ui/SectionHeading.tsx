import type { ReactNode } from "react";
import { TextReveal } from "@/components/animation/TextReveal";
import { FadeUp } from "@/components/animation/FadeUp";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  children: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "masthead" | "display" | "headline" | "title";
  mode?: "lines" | "words";
  className?: string;
  headingClassName?: string;
  id?: string;
}

const sizes = {
  hero: "text-hero",
  masthead: "text-masthead",
  display: "text-display",
  headline: "text-headline",
  title: "text-title",
} as const;

/** Eyebrow label + masked-reveal heading (+ optional lead paragraph). */
export function SectionHeading({
  eyebrow,
  children,
  lead,
  as = "h2",
  size = "display",
  mode = "lines",
  className,
  headingClassName,
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6 md:gap-8", className)}>
      {eyebrow && (
        <FadeUp y={12}>
          <p className="label text-fg-2">{eyebrow}</p>
        </FadeUp>
      )}
      <TextReveal
        as={as}
        id={id}
        mode={mode}
        className={cn("font-display uppercase", sizes[size], headingClassName)}
      >
        {children}
      </TextReveal>
      {lead && (
        <FadeUp delay={0.15}>
          <p className="max-w-[46ch] text-lead text-fg-2">{lead}</p>
        </FadeUp>
      )}
    </div>
  );
}
