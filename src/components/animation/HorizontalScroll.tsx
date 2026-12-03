"use client";

import {
  createContext,
  useContext,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useScroll } from "@/components/providers/ScrollEngine";

/**
 * Lets panels inside the track build their own ScrollTriggers against the
 * horizontal movement:
 *   ScrollTrigger({ trigger: panel, containerAnimation: tween.current, ... })
 */
const HScrollContext = createContext<MutableRefObject<gsap.core.Tween | null> | null>(null);
export const useHorizontalTween = () => useContext(HScrollContext);

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  /** Called on every scrub update with 0-1 progress (full tier only). */
  onProgress?: (progress: number) => void;
  /** Cursor label while the track is draggable. */
  cursorLabel?: string;
  /** Fixed UI inside the pinned frame (progress bar etc.); not part of the moving track. */
  overlay?: ReactNode;
  id?: string;
}

/**
 * Horizontal pinned section.
 *
 *  full tier   → the section pins, vertical scroll drives horizontal
 *                movement; dragging the track also scrubs it.
 *  other tiers → no pin, no scroll-jacking: the track becomes a native,
 *                swipeable scroll-snap row.
 *
 * Panels should be `shrink-0` and add `calm:snap-center`.
 * Sets --h-progress (0-1) on the root for CSS-driven progress UI.
 */
export function HorizontalScroll({
  children,
  className,
  trackClassName,
  onProgress,
  cursorLabel = "DRAG",
  overlay,
  id,
}: HorizontalScrollProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const scroll = useScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(mq.full, () => {
        const rootEl = root.current;
        const trackEl = track.current;
        if (!rootEl || !trackEl) return;

        const distance = () => Math.max(0, trackEl.scrollWidth - rootEl.clientWidth);

        tween.current = gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: rootEl,
            pin: true,
            scrub: 0.6,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              rootEl.style.setProperty("--h-progress", self.progress.toFixed(4));
              onProgress?.(self.progress);
            },
          },
        });

        // Drag the track to scrub (vertical scroll ↔ horizontal movement are 1:1).
        let down = false;
        let moved = false;
        let startX = 0;
        let startScroll = 0;
        const onDown = (e: PointerEvent) => {
          if (e.button !== 0) return;
          down = true;
          moved = false;
          startX = e.clientX;
          startScroll = window.scrollY;
        };
        const onMove = (e: PointerEvent) => {
          if (!down) return;
          const dx = e.clientX - startX;
          if (Math.abs(dx) > 6) moved = true;
          if (moved) scroll.scrollTo(startScroll - dx, { immediate: true });
        };
        const onUp = () => {
          down = false;
        };
        // Swallow the click that ends a drag so cards/links aren't activated.
        const onClickCapture = (e: Event) => {
          if (moved) {
            e.preventDefault();
            e.stopPropagation();
            moved = false;
          }
        };
        trackEl.addEventListener("pointerdown", onDown);
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
        trackEl.addEventListener("click", onClickCapture, true);

        return () => {
          trackEl.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          trackEl.removeEventListener("click", onClickCapture, true);
          tween.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <HScrollContext.Provider value={tween}>
      <div
        ref={root}
        id={id}
        className={cn("relative full:h-svh full:overflow-hidden", className)}
      >
        <div
          ref={track}
          data-cursor={cursorLabel}
          className={cn(
            "flex will-change-transform",
            // swipeable row everywhere except the pinned desktop tier
            "calm:snap-x calm:snap-mandatory calm:overflow-x-auto calm:overscroll-x-contain calm:[scrollbar-width:none]",
            "full:h-full full:w-max full:select-none",
            trackClassName,
          )}
        >
          {children}
        </div>
        {overlay}
      </div>
    </HScrollContext.Provider>
  );
}
