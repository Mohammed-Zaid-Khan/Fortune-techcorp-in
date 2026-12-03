"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { applyTier, computeTier, subscribeTier } from "@/lib/motion-store";

interface ScrollToOptions {
  duration?: number;
  immediate?: boolean;
  offset?: number;
}

export interface ScrollApi {
  scrollTo: (target: number | string | HTMLElement, opts?: ScrollToOptions) => void;
  /** Lock scrolling (menu open, page transition). */
  lock: () => void;
  unlock: () => void;
  /** Recalculate every ScrollTrigger (call after dynamic content loads). */
  refresh: () => void;
}

const noop = () => {};
const ScrollContext = createContext<ScrollApi>({
  scrollTo: noop,
  lock: noop,
  unlock: noop,
  refresh: noop,
});

export const useScroll = () => useContext(ScrollContext);

/**
 * ScrollEngine - the one place scrolling is configured.
 *
 *  • Lenis smooth scrolling ONLY in the "full" tier (desktop, fine pointer,
 *    no reduced-motion). Everywhere else the browser scrolls natively.
 *  • Lenis is driven by gsap.ticker and feeds ScrollTrigger.update, so there
 *    is a single RAF loop and no duplicate scroll listeners.
 *  • Owns ScrollTrigger refresh timing (fonts, load, route change).
 *  • Keeps <html data-motion> in sync with the environment.
 */
export function ScrollEngine({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Keep data-motion in sync (initial value is set by the inline script).
  useEffect(() => {
    applyTier(computeTier());
    return subscribeTier(() => {});
  }, []);

  // Lenis lifecycle, tied to the "full" media query.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(mq.full, () => {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: false });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  // Refresh when late layout changes happen.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  // Refresh after each route change, once the new page has laid out.
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [pathname]);

  const api = useMemo<ScrollApi>(
    () => ({
      scrollTo(target, opts = {}) {
        const { duration = 1.4, immediate = false, offset = 0 } = opts;
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(target as never, { duration, immediate, offset });
          return;
        }
        const behavior: ScrollBehavior = immediate ? "auto" : "smooth";
        if (typeof target === "number") {
          window.scrollTo({ top: target + offset, behavior });
          return;
        }
        const el =
          typeof target === "string"
            ? document.querySelector<HTMLElement>(target)
            : target;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior });
        }
      },
      lock() {
        document.documentElement.classList.add("scroll-locked");
        lenisRef.current?.stop();
      },
      unlock() {
        document.documentElement.classList.remove("scroll-locked");
        lenisRef.current?.start();
      },
      refresh() {
        ScrollTrigger.refresh();
      },
    }),
    [],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
