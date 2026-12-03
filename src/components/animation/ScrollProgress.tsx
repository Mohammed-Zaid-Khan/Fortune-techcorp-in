"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";

/** 2px accent line across the top, scaled by page scroll progress. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(mq.motionOK, () => {
      const setScale = gsap.quickSetter(el, "scaleX") as (v: number) => void;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => setScale(self.progress),
      });
    });
    return () => mm.revert();
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] bg-transparent"
    >
      <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
    </div>
  );
}
