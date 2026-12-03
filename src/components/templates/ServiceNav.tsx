"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useScroll } from "@/components/providers/ScrollEngine";

interface ServiceNavProps {
  items: { slug: string; title: string }[];
}

/** Sticky in-page navigation. Highlights the service row nearest the viewport centre (IntersectionObserver). */
export function ServiceNav({ items }: ServiceNavProps) {
  const [active, setActive] = useState(items[0]?.slug);
  const scroll = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const slug = (e.target as HTMLElement).dataset.service;
          if (e.isIntersecting && slug) setActive(slug);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-service]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Services" className="lg:sticky lg:top-28">
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
        {items.map((s) => (
          <li key={s.slug} className="shrink-0">
            <a
              href={`#${s.slug}`}
              aria-current={active === s.slug ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scroll.scrollTo(`#${s.slug}`, { offset: -100 });
              }}
              className={cn(
                "block min-h-11 rounded-full px-4 py-2.5 text-nav font-medium transition-colors duration-[var(--dur-hover)] lg:min-h-0 lg:rounded-none lg:border-l-2 lg:px-5 lg:py-2",
                active === s.slug
                  ? "bg-accent text-on-accent lg:border-brand-orange lg:bg-transparent lg:text-fg"
                  : "text-fg-2 hover:text-fg lg:border-line",
              )}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
