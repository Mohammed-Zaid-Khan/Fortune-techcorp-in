"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { nav, primaryCta } from "@/data/site";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/providers/TransitionProvider";

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}

type Theme = "dark" | "light";

/**
 * Header
 *  • Transparent over the hero; collapses to a compact floating pill with
 *    backdrop blur once scrolled (IntersectionObserver on a sentinel - no
 *    scroll listener).
 *  • Follows the theme of the section beneath it (data-section/data-theme),
 *    so text colours flip between dark and light automatically.
 *  • Active route is highlighted; forced dark while the menu is open.
 */
export function Header({ menuOpen, onToggleMenu, menuButtonRef }: HeaderProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const themeRef = useRef<Theme>(pathname === "/" ? "dark" : "light");
  const menuOpenRef = useRef(menuOpen);
  const [scrolled, setScrolled] = useState(false);

  // Compact state.
  useEffect(() => {
    const sentinel = document.querySelector("[data-scroll-sentinel]");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  const paint = () => {
    if (headerRef.current) {
      headerRef.current.dataset.theme = menuOpenRef.current ? "dark" : themeRef.current;
    }
  };

  // Theme follows the section under the header. Rebuilt on route change.
  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-section][data-theme]");
      if (sections[0]) {
        themeRef.current = sections[0].dataset.theme === "light" ? "light" : "dark";
        paint();
      }
      sections.forEach((el) => {
        const apply = (self: ScrollTrigger) => {
          if (self.isActive) {
            themeRef.current = el.dataset.theme === "light" ? "light" : "dark";
            paint();
          }
        };
        ScrollTrigger.create({
          trigger: el,
          start: "top 48px",
          end: "bottom 48px",
          onToggle: apply,
          onRefresh: apply,
          // Measure after every pin-spacer on the page has been created.
          refreshPriority: -10,
        });
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  useEffect(() => {
    menuOpenRef.current = menuOpen;
    paint();
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={headerRef}
      data-theme={pathname === "/" ? "dark" : "light"}
      data-scrolled={scrolled}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex justify-center bg-transparent px-[var(--gutter)] pt-3 text-fg"
    >
      <div
        className={cn(
          "pointer-events-auto flex w-full items-center justify-between gap-3 border sm:gap-6",
          "transition-[max-width,padding,background-color,border-color,backdrop-filter] duration-500 ease-out-expo",
          scrolled
            ? "max-w-[1040px] rounded-full border-line bg-bg/85 py-1.5 pl-3 pr-1.5 backdrop-blur-xl sm:py-2 sm:pl-5 sm:pr-2"
            : "max-w-[1680px] border-transparent bg-transparent py-2 pl-0 pr-0 sm:py-3",
        )}
      >
        <TransitionLink href="/" aria-label="Fortune Techcorp - home" className="rounded-full">
          <Logo />
        </TransitionLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-2 rounded-full px-3.5 py-2 text-nav font-medium transition-colors duration-[var(--dur-hover)]",
                      active ? "text-fg" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 bottom-1 h-[2px] origin-left bg-accent-text transition-transform duration-[var(--dur-hover)] ease-out-expo",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button href={primaryCta.href} size="sm" variant="accent">
              {primaryCta.label}
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={onToggleMenu}
            className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-line px-3.5 text-nav font-medium transition-colors duration-[var(--dur-hover)] hover:bg-fg hover:text-bg sm:gap-3 sm:px-4"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-5">
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-300 ease-out-expo",
                  menuOpen ? "top-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-300 ease-out-expo",
                  menuOpen ? "top-1/2 -rotate-45" : "bottom-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
