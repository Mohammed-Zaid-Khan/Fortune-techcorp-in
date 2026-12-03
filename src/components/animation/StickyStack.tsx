"use client";

import { Children, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface StickyStackProps {
  children: ReactNode;
  /** Vertical offset (px) between stuck cards, so earlier cards peek out. */
  offset?: number;
  /** Radius class applied to the dimming overlay - match your cards. */
  radius?: string;
  className?: string;
}

/**
 * Sticky stacking cards.
 *
 * Positioning is pure CSS `position: sticky` (tablet and up), which means
 * no pin-spacers and nothing to get stuck. GSAP only decorates: as the
 * next card slides over, the previous one scales back and dims. On phones
 * the cards simply flow vertically.
 */
export function StickyStack({
  children,
  offset = 18,
  radius = "rounded-3xl",
  className,
}: StickyStackProps) {
  const root = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.lite, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-item]", el);
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const inner = card.querySelector<HTMLElement>("[data-stack-inner]");
          const dim = card.querySelector<HTMLElement>("[data-stack-dim]");
          const scrollTrigger = {
            trigger: next,
            start: "top bottom",
            end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
            scrub: true,
            invalidateOnRefresh: true,
          };
          gsap.to(inner, { scale: 0.93, ease: "none", scrollTrigger });
          gsap.to(dim, { opacity: 0.55, ease: "none", scrollTrigger });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {items.map((child, i) => (
        <div
          key={i}
          data-stack-item
          className="mb-6 md:sticky md:mb-[10vh]"
          style={{ top: `calc(var(--stack-top) + ${i * offset}px)` }}
        >
          <div data-stack-inner className="relative origin-top will-change-transform">
            {child}
            <div
              data-stack-dim
              aria-hidden="true"
              className={cn("pointer-events-none absolute inset-0 bg-black opacity-0", radius)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
