"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";

interface CountUpProps {
  value: number;
  suffix?: string;
  delay?: number;
  className?: string;
}

/** Counts from 0 to `value` when scrolled into view. Server markup already holds the final number. */
export function CountUp({ value, suffix = "", delay = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        const o = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(o, {
          v: value,
          duration: 1.8,
          delay,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(o.v)}${suffix}`;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value, suffix] },
  );

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      {value}
      {suffix}
    </span>
  );
}
