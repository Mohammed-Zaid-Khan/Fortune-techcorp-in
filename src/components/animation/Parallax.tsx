"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq, parallax as depth, trigger } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Depth presets (see lib/motion.ts). Positive moves with scroll slower
 * than the page (recedes); negative moves faster (comes forward).
 */
type Depth = keyof typeof depth;

interface ParallaxLayerProps {
  children: ReactNode;
  /** Preset depth, or a custom amplitude in % of the element's own height. */
  depth?: Depth | number;
  className?: string;
}

/**
 * Decorative / foreground movement. Tablet and up only - disabled on
 * phones and for reduced-motion users. Keep amplitudes small.
 */
export function ParallaxLayer({ children, depth: d = "midground", className }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const amount = typeof d === "number" ? d : depth[d];

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.lite, () => {
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: trigger.parallax.start,
              end: trigger.parallax.end,
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [amount] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

interface ParallaxMediaProps {
  children: ReactNode;
  /** Amplitude in % (default 8). Image is oversized to hide edges. */
  amount?: number;
  className?: string;
}

/**
 * Media with an internal parallax: the frame stays put (overflow clipped),
 * the picture drifts inside it.
 */
export function ParallaxMedia({ children, amount = 8, className }: ParallaxMediaProps) {
  const frame = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const f = frame.current;
      const m = media.current;
      if (!f || !m) return;
      const mm = gsap.matchMedia();
      mm.add(mq.lite, () => {
        gsap.fromTo(
          m,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: f,
              start: trigger.parallax.start,
              end: trigger.parallax.end,
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame, dependencies: [amount] },
  );

  const over = amount * 2;
  return (
    <div ref={frame} className={cn("relative mask-clip", className)}>
      <div
        ref={media}
        className="absolute inset-x-0 will-change-transform flat:inset-0!"
        style={{ top: `-${over / 2}%`, bottom: `-${over / 2}%` }}
      >
        {children}
      </div>
    </div>
  );
}
