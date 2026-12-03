"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, mq, stagger as staggers, trigger } from "@/lib/motion";

interface FadeUpProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Animate direct children (data-fade-item) one after another instead of the wrapper. */
  stagger?: boolean;
  start?: string;
}

/** Fade + rise on enter. Wrapper itself, or its [data-fade-item] children when `stagger`. */
export function FadeUp({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  y = 28,
  stagger = false,
  start = trigger.reveal.start,
}: FadeUpProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        const targets = stagger
          ? gsap.utils.toArray<HTMLElement>("[data-fade-item]", el)
          : [el];
        if (stagger) {
          gsap.set(el, { opacity: 1 });
          gsap.set(targets, { opacity: 0, y });
        } else {
          gsap.set(el, { opacity: 0, y });
        }
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: duration.textReveal,
          ease: ease.out,
          delay,
          stagger: stagger ? staggers.items : 0,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal={stagger ? undefined : "fade"}>
      {children}
    </Tag>
  );
}
