"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/brand/Logo";

const RAYS = 20;
const C = 300;

const rays = Array.from({ length: RAYS }, (_, i) => {
  const a = (i / RAYS) * Math.PI * 2 + 0.15;
  const far = i % 2 === 0 ? 285 : 235;
  const near = 52;
  const p = (r: number) => [Math.round((C + Math.cos(a) * r) * 10) / 10, Math.round((C + Math.sin(a) * r) * 10) / 10];
  const [x1, y1] = p(far);
  const [x2, y2] = p(near);
  return { x1, y1, x2, y2 };
});

/**
 * Lines drawn in from the edges converge on the brand mark, scrubbed by
 * scroll. Static (fully drawn) for reduced motion.
 */
export function ConvergeLines({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.motionOK, () => {
        const lines = el.querySelectorAll("[data-ray]");
        const nodes = el.querySelectorAll("[data-node]");
        const mark = el.querySelector("[data-mark]");
        const scrollTrigger = { trigger: el, start: "top 85%", end: "center 50%", scrub: true };
        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.to(lines, { strokeDashoffset: 0, ease: "none", stagger: 0.015, scrollTrigger });
        gsap.fromTo(nodes, { opacity: 0 }, { opacity: 1, ease: "none", stagger: 0.015, scrollTrigger });
        gsap.fromTo(
          mark,
          { scale: 0.55, opacity: 0.25 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className={cn("relative aspect-square w-full", className)}>
      <svg viewBox="0 0 600 600" className="absolute inset-0 size-full text-fg/35">
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          {rays.map((r, i) => (
            <line key={i} data-ray pathLength={1} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
          ))}
        </g>
        <g fill="var(--brand-orange)">
          {rays.map((r, i) => (
            <circle key={i} data-node cx={r.x1} cy={r.y1} r={4} />
          ))}
        </g>
        <circle cx={C} cy={C} r={52} fill="none" stroke="var(--brand-yellow)" strokeWidth="2" />
      </svg>
      <div data-mark className="absolute inset-0 grid place-items-center text-fg">
        <LogoMark className="size-[16%]" />
      </div>
    </div>
  );
}
