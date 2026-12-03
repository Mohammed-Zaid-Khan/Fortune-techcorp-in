"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SheetSectionProps {
  children: ReactNode;
  theme: "dark" | "light";
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
}

/**
 * A section that arrives as a "sheet": its top corners are rounded as it
 * rises from below and flatten as it settles. Used to carry the page from a
 * dark section into a light one (and back) without a hard cut.
 */
export function SheetSection({ children, theme, id, className, ...rest }: SheetSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        gsap.fromTo(
          el,
          { borderTopLeftRadius: "6vw", borderTopRightRadius: "6vw" },
          {
            borderTopLeftRadius: "0vw",
            borderTopRightRadius: "0vw",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id={id}
      data-section
      data-theme={theme}
      className={cn("section-y relative z-10 overflow-hidden", className)}
      {...rest}
    >
      {children}
    </section>
  );
}
