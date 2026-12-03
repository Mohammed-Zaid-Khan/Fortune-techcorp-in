"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useScroll } from "@/components/providers/ScrollEngine";

/** Appears after one viewport of scrolling; scrolls to the top smoothly. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const scroll = useScroll();

  useGSAP(() => {
    ScrollTrigger.create({
      start: () => window.innerHeight,
      end: "max",
      onToggle: (self) => setVisible(self.isActive),
    });
  });

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => scroll.scrollTo(0, { duration: 1.6 })}
      className={cn(
        "fixed bottom-4 right-4 z-[75] grid size-12 place-items-center rounded-full border border-line bg-brand-charcoal/90 text-[#faf9f5] shadow-sm backdrop-blur-md md:bottom-8 md:right-8",
        "transition-[opacity,transform,background-color,color] duration-300 ease-out-expo hover:bg-accent hover:text-on-accent",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
