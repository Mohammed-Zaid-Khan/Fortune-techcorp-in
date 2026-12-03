"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { duration, ease, mq, stagger as staggers, trigger } from "@/lib/motion";

type Mode = "lines" | "words" | "chars";

interface TextRevealProps {
  as?: ElementType;
  children: ReactNode;
  /** lines: mask-based vertical line reveal · words: word-by-word · chars: only where justified */
  mode?: Mode;
  /** "view": when scrolled into view · "load": immediately */
  on?: "view" | "load";
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  className?: string;
  id?: string;
}

/**
 * Mask-based text reveal built on SplitText.
 * Each line sits in its own overflow-clip mask and rises into place.
 * Re-splits automatically on resize/font load (autoSplit) and keeps its
 * progress. Hidden-until-ready is handled in CSS (see globals.css) with a
 * failsafe, so content never stays invisible if JS fails.
 */
export function TextReveal({
  as: Tag = "div",
  children,
  mode = "lines",
  on = "view",
  delay = 0,
  stagger,
  duration: dur,
  start = trigger.reveal.start,
  className,
  id,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        const split = SplitText.create(el, {
          type: mode === "lines" ? "lines" : mode === "words" ? "lines,words" : "lines,words,chars",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            const targets =
              mode === "lines" ? self.lines : mode === "words" ? self.words : self.chars;
            return gsap.from(targets, {
              yPercent: 115,
              duration: dur ?? duration.textReveal,
              ease: ease.out,
              stagger: stagger ?? staggers[mode],
              delay,
              scrollTrigger:
                on === "view" ? { trigger: el, start, once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [mode, on] },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="text">
      {children}
    </Tag>
  );
}
