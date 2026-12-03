"use client";

import { useEffect, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { duration, ease, mq } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { company, contact, fortuneGroup, nav, primaryCta, social } from "@/data/site";
import { liveUrl, liveValue } from "@/data";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { NodeField } from "@/components/brand/NodeField";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { TransitionLink } from "@/components/providers/TransitionProvider";

interface NavigationOverlayProps {
  open: boolean;
  onClose: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}

const items = [...nav, { label: "Contact", href: "/contact" }];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen menu: clip-path reveal from the top, staggered masked link
 * entrance, subtle node-field backdrop. Focus is trapped while open, Esc
 * closes, and focus returns to the menu button.
 */
export function NavigationOverlay({ open, onClose, menuButtonRef }: NavigationOverlayProps) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const wasOpen = useRef(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(
        { motion: mq.motionOK, reduced: mq.reduce },
        (ctx) => {
          const reduced = Boolean(ctx.conditions?.reduced);
          const links = el.querySelectorAll("[data-menu-link-inner]");
          const meta = el.querySelectorAll("[data-menu-meta]");
          const timeline = gsap
            .timeline({
              paused: true,
              defaults: { ease: ease.inOut },
              onReverseComplete: () => {
                gsap.set(el, { visibility: "hidden" });
              },
            })
            .set(el, { visibility: "visible" })
            .fromTo(
              el,
              { clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: duration.menu },
            )
            .fromTo(
              links,
              { yPercent: 115 },
              { yPercent: 0, duration: duration.menu, ease: ease.out, stagger: 0.06 },
              "-=0.45",
            )
            .fromTo(
              meta,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.7, ease: ease.out, stagger: 0.06 },
              "-=0.7",
            );
          if (reduced) timeline.timeScale(50);
          tl.current = timeline;
          return () => {
            timeline.kill();
            tl.current = null;
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  // Drive the timeline and manage focus.
  useEffect(() => {
    const timeline = tl.current;
    if (open) {
      wasOpen.current = true;
      if (timeline) timeline.play();
      else root.current?.style.setProperty("visibility", "visible");
      const first = root.current?.querySelector<HTMLElement>("a[href]");
      const id = window.setTimeout(() => first?.focus(), 350);
      return () => window.clearTimeout(id);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      if (timeline) timeline.reverse();
      else root.current?.style.setProperty("visibility", "hidden");
    }
  }, [open]);

  // Esc to close + Tab trap (overlay controls + the header menu button).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !root.current) return;
      const nodes = [
        ...root.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        ...(menuButtonRef.current ? [menuButtonRef.current] : []),
      ];
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, menuButtonRef]);

  const email = liveValue(contact.email);
  const phone = liveValue(contact.phone);
  const address = liveValue(contact.address);
  const groupUrl = liveUrl(fortuneGroup.website);
  const liveSocial = social.filter((s) => s.url && (s.status === "verified" || (s.status === "placeholder" && SHOW_PLACEHOLDERS)));

  return (
    <div
      id="site-menu"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      data-theme="dark"
      data-lenis-prevent
      className="invisible fixed inset-0 z-[60] overflow-y-auto overscroll-contain text-fg"
      style={{ clipPath: "inset(0% 0% 100% 0%)" }}
    >
      <NodeField className="absolute inset-0 size-full text-fg/[0.07]" count={34} seed={5} />

      <div className="container-site relative flex min-h-svh flex-col pb-10 pt-24 sm:pt-28 md:pt-32">
        <div className="grid-12 flex-1 gap-y-10 md:gap-y-12">
          <nav aria-label="Menu" className="col-span-4 md:col-span-8 lg:col-span-7">
            <ul className="flex flex-col">
              {items.map((item, i) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="mask-clip">
                    <TransitionLink
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="group block py-2 outline-offset-0"
                    >
                      <span
                        data-menu-link-inner
                        className="flex items-baseline gap-3 sm:gap-4 md:gap-6"
                      >
                        <span className="label w-6 shrink-0 tabular-nums text-fg-2 md:w-8">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[clamp(2rem,7.5vw,6.25rem)] uppercase leading-[0.98] tracking-[-0.03em]",
                            "transition-[transform,color] duration-[var(--dur-button)] ease-out-expo group-hover:translate-x-3 group-hover:text-accent",
                            active && "text-accent",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <aside
            aria-label="Contact"
            className="col-span-4 flex flex-col gap-10 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:pt-3"
          >
            <div data-menu-meta className="flex flex-col gap-3">
              <p className="label text-fg-2">Contact</p>
              <ul className="flex flex-col gap-2 text-lead">
                <li>
                  {email ? (
                    <a href={`mailto:${email}`} className="hover:text-accent">
                      {email}
                    </a>
                  ) : (
                    SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Email - add in data/site.ts</PlaceholderTag>
                  )}
                </li>
                <li>
                  {phone ? (
                    <a href={`tel:${phone}`} className="hover:text-accent">
                      {phone}
                    </a>
                  ) : (
                    SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Phone - add in data/site.ts</PlaceholderTag>
                  )}
                </li>
                <li className="text-fg-2">
                  {address ? (
                    address
                  ) : (
                    SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Address - verified only</PlaceholderTag>
                  )}
                </li>
              </ul>
            </div>

            {liveSocial.length > 0 && (
              <div data-menu-meta className="flex flex-col gap-3">
                <p className="label text-fg-2">Follow</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-nav">
                  {liveSocial.map((s) => (
                    <li key={s.label}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div data-menu-meta className="flex flex-col gap-3">
              <p className="label text-fg-2">{company.group}</p>
              <p className="max-w-[36ch] text-fg-2">
                Technology and digital solutions company of {company.group}.
              </p>
              {groupUrl && (
                <a href={groupUrl} target="_blank" rel="noopener noreferrer" className="text-nav underline underline-offset-4 hover:text-accent">
                  Explore {company.group}
                </a>
              )}
            </div>

            <div data-menu-meta>
              <Button href={primaryCta.href} variant="accent" onClick={onClose}>
                {primaryCta.label}
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
