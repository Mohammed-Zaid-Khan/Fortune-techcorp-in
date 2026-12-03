"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useScroll } from "@/components/providers/ScrollEngine";
import { Header } from "./Header";
import { NavigationOverlay } from "./NavigationOverlay";

/** Header + full-screen menu + the scroll sentinel the header observes. */
export function SiteChrome() {
  const pathname = usePathname();
  const scroll = useScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu whenever the route changes (including back/forward).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) scroll.lock();
    else scroll.unlock();
  }, [open, scroll]);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  return (
    <>
      <div
        data-scroll-sentinel
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-20 w-px"
      />
      <Header menuOpen={open} onToggleMenu={toggle} menuButtonRef={menuButtonRef} />
      <NavigationOverlay open={open} onClose={close} menuButtonRef={menuButtonRef} />
    </>
  );
}
