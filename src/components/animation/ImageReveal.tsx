"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, mq, trigger } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Variant =
  /** Clip-path wipe + inner scale settle (project images, galleries). */
  | "clip"
  /** Scale 0.9 → 1 with fade. */
  | "scale"
  /** Scrubbed rounded-mask expansion to full bleed (hero → about, work → industries). */
  | "expand";

interface ImageRevealProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Inner media wrapper classes (e.g. aspect ratio). */
  innerClassName?: string;
  /** expand: start inset (percent of width) of the mask. */
  inset?: number;
  radius?: number;
}

/**
 * Wraps any media (next/image, <Visual>, video) in a reveal. The wrapper
 * clips; the child fills it. Reduced motion shows the media immediately.
 */
export function ImageReveal({
  children,
  variant = "clip",
  className,
  innerClassName,
  inset = 12,
  radius = 28,
}: ImageRevealProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrap.current;
      const media = inner.current;
      if (!el || !media) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        if (variant === "clip") {
          gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)" });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: trigger.reveal.start, once: true },
          });
          tl.to(el, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: duration.imageReveal,
            ease: ease.inOut,
          }).fromTo(
            media,
            { scale: 1.25 },
            { scale: 1, duration: duration.imageReveal * 1.2, ease: ease.out },
            0,
          );
        } else if (variant === "scale") {
          gsap.fromTo(
            el,
            { scale: 0.9, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: duration.imageReveal,
              ease: ease.out,
              scrollTrigger: { trigger: el, start: trigger.reveal.start, once: true },
            },
          );
        } else {
          gsap.fromTo(
            el,
            { clipPath: `inset(${inset * 0.6}% ${inset}% round ${radius}px)` },
            {
              clipPath: "inset(0% 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 18%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            media,
            { scale: 1.2 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 92%", end: "bottom 30%", scrub: true },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: wrap, dependencies: [variant] },
  );

  return (
    <div
      ref={wrap}
      data-reveal={variant === "clip" ? "clip" : undefined}
      className={cn("mask-clip", className)}
    >
      <div ref={inner} className={cn("size-full will-change-transform", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
