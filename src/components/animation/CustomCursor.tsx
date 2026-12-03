"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";

/**
 * Minimal custom cursor - "full" tier only (desktop, fine pointer,
 * no reduced-motion). Disabled entirely on touch.
 *
 *   default            small dot
 *   a / button / input slightly larger ring
 *   [data-cursor="X"]  accent disc with label X (VIEW, EXPLORE, PLAY, DRAG…)
 *
 * The native cursor is hidden only over [data-cursor] areas.
 */
export function CustomCursor() {
  const root = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(mq.full, () => {
      const el = root.current;
      const d = disc.current;
      const text = label.current;
      if (!el || !d || !text) return;

      document.documentElement.classList.add("cursor-on");
      const moveX = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
      const moveY = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
      let mode: "dot" | "link" | "label" = "dot";

      const setMode = (next: typeof mode, name = "") => {
        if (next === mode && text.textContent === name) return;
        mode = next;
        text.textContent = name;
        if (next === "label") {
          d.dataset.mode = "label";
          gsap.to(d, { width: 92, height: 92, duration: 0.45, ease: "expo.out" });
          gsap.to(text, { opacity: 1, duration: 0.25, delay: 0.08 });
        } else if (next === "link") {
          d.dataset.mode = "link";
          gsap.to(d, { width: 36, height: 36, duration: 0.35, ease: "expo.out" });
          gsap.to(text, { opacity: 0, duration: 0.12 });
        } else {
          d.dataset.mode = "dot";
          gsap.to(d, { width: 12, height: 12, duration: 0.35, ease: "expo.out" });
          gsap.to(text, { opacity: 0, duration: 0.12 });
        }
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        gsap.to(el, { opacity: 1, duration: 0.2, overwrite: "auto" });
        moveX(e.clientX);
        moveY(e.clientY);
      };
      const onOver = (e: PointerEvent) => {
        const t = e.target as HTMLElement | null;
        const labelled = t?.closest<HTMLElement>("[data-cursor]");
        if (labelled) return setMode("label", labelled.dataset.cursor);
        if (t?.closest("a, button, [role='button'], input, textarea, select, summary"))
          return setMode("link");
        setMode("dot");
      };
      const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.2 });

      gsap.set(el, { opacity: 0 });
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);

      return () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        document.documentElement.classList.remove("cursor-on");
      };
    });
    return () => mm.revert();
  });

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[110] opacity-0"
    >
      <div
        ref={disc}
        data-mode="dot"
        className="-translate-x-1/2 -translate-y-1/2 grid size-3 place-items-center rounded-full bg-white mix-blend-difference data-[mode=label]:bg-accent data-[mode=label]:mix-blend-normal data-[mode=link]:bg-transparent data-[mode=link]:ring-1 data-[mode=link]:ring-white"
      >
        <span
          ref={label}
          className="label whitespace-nowrap text-on-accent opacity-0"
        />
      </div>
    </div>
  );
}
