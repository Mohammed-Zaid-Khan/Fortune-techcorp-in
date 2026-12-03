"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, mq } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface DrawLineProps {
  className?: string;
  delay?: number;
}

/** Hairline that draws itself left to right on enter (the "connecting line" motif). */
export function DrawLine({ className, delay = 0 }: DrawLineProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: duration.section * 1.6,
            delay,
            ease: ease.inOut,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref} aria-hidden="true" className={cn("h-px origin-left bg-fg/25", className)} />;
}
