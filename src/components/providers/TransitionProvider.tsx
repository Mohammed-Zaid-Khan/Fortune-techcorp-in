"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { duration, ease, mq, stagger } from "@/lib/motion";
import { isExternalHref } from "@/lib/utils";
import { LogoMark } from "@/components/brand/Logo";
import { useScroll } from "./ScrollEngine";

interface TransitionApi {
  navigate: (href: string) => void;
}
const TransitionContext = createContext<TransitionApi>({ navigate: () => {} });
export const usePageNavigate = () => useContext(TransitionContext).navigate;

const STRIPS = 5;

/**
 * Page transitions.
 *
 * Exit:   five vertical panels wipe up and cover the viewport.
 * Swap:   router.push() fires while covered, so no content flashes.
 * Enter:  once the pathname changes, scroll is reset and the panels wipe
 *         off upward, revealing the new page.
 *
 * Browser back/forward and reduced-motion navigate directly (no cover).
 * A failsafe always uncovers the page if a navigation never completes.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const scroll = useScroll();
  const overlay = useRef<HTMLDivElement>(null);
  const state = useRef<{ busy: boolean; target: string | null; failsafe: number }>({
    busy: false,
    target: null,
    failsafe: 0,
  });

  const reveal = useCallback(() => {
    const el = overlay.current;
    const s = state.current;
    if (!el) return;
    window.clearTimeout(s.failsafe);
    const strips = el.querySelectorAll("[data-strip]");
    const mark = el.querySelector("[data-mark]");
    scroll.scrollTo(0, { immediate: true });
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(el, { visibility: "hidden", pointerEvents: "none" });
          s.busy = false;
          s.target = null;
          scroll.unlock();
          ScrollTrigger.refresh();
        },
      })
      .set(strips, { transformOrigin: "50% 0%" })
      .to(mark, { opacity: 0, duration: 0.25, ease: "power2.out" })
      .to(
        strips,
        {
          scaleY: 0,
          duration: duration.pageReveal,
          ease: ease.inOut,
          stagger: { each: stagger.strips, from: "start" },
        },
        "<0.05",
      );
  }, [scroll]);

  const navigate = useCallback(
    (href: string) => {
      const s = state.current;
      const el = overlay.current;
      if (s.busy) return;

      const samePath = new URL(href, window.location.href).pathname === window.location.pathname;
      const reduced = window.matchMedia(mq.reduce).matches;
      if (!el || reduced || samePath) {
        if (!samePath) releasePins();
        router.push(href);
        return;
      }

      s.busy = true;
      s.target = href;
      scroll.lock();
      const strips = el.querySelectorAll("[data-strip]");
      const mark = el.querySelector("[data-mark]");
      gsap.set(el, { visibility: "visible", pointerEvents: "auto" });
      gsap.set(strips, { transformOrigin: "50% 100%" });
      gsap
        .timeline({
          onComplete: () => {
            releasePins();
            router.push(href);
          },
        })
        .to(strips, {
          scaleY: 1,
          duration: duration.pageCover,
          ease: ease.inOut,
          stagger: { each: stagger.strips, from: "start" },
        })
        .to(mark, { opacity: 1, duration: 0.3, ease: "power2.out" }, "-=0.3");

      // If the route never changes (error / offline), never trap the user.
      s.failsafe = window.setTimeout(reveal, 6000);
    },
    [router, scroll, reveal],
  );

  // Route changed → uncover (only when we initiated the navigation).
  useEffect(() => {
    const s = state.current;
    if (!s.busy || !s.target) return;
    const targetPath = new URL(s.target, window.location.href).pathname;
    if (pathname !== targetPath) return;
    // Wait a frame so the new page has mounted and its triggers exist.
    const id = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(id);
  }, [pathname, reveal]);

  const api = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={overlay}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[100]"
      >
        <div className="absolute inset-0 flex">
          {Array.from({ length: STRIPS }, (_, i) => (
            <div
              key={i}
              data-strip
              className="h-full flex-1 origin-bottom scale-y-0 bg-brand-charcoal shadow-[0_0_0_1px_var(--brand-charcoal)]"
            />
          ))}
        </div>
        <div data-mark className="absolute inset-0 grid place-items-center text-[#faf9f5] opacity-0">
          <LogoMark className="size-12" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

/**
 * Pin-spacers wrap pinned sections in extra DOM nodes that React does not
 * know about; unmounting the page with them in place throws insertBefore
 * errors. Reverting pinned triggers first unwraps them cleanly.
 */
function releasePins() {
  ScrollTrigger.getAll()
    .filter((t) => t.pin)
    .forEach((t) => t.kill(true));
}

/**
 * Drop-in replacement for next/link that routes internal navigation
 * through the page-transition system. External links, hashes, modified
 * clicks and target=_blank behave natively.
 */
export function TransitionLink({
  href,
  onClick,
  target,
  ...props
}: ComponentProps<typeof Link>) {
  const navigate = usePageNavigate();
  const scroll = useScroll();
  const hrefStr = typeof href === "string" ? href : (href.pathname ?? "/");

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (target && target !== "_self") return;
    if (isExternalHref(hrefStr)) return;
    e.preventDefault();
    if (hrefStr.startsWith("#")) {
      scroll.scrollTo(hrefStr);
      return;
    }
    navigate(hrefStr);
  };

  return <Link href={href} target={target} onClick={handle} {...props} />;
}
