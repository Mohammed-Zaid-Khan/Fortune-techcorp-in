"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/data/partners";
import { cn } from "@/lib/utils";

/** Verified testimonials only. Keyboard and screen-reader friendly (live region, labelled controls). */
export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const t = items[i];
  if (!t) return null;
  const go = (n: number) => setI((n + items.length) % items.length);

  return (
    <figure className="flex flex-col gap-8">
      <div aria-live="polite" className="flex min-h-40 flex-col gap-8">
        <blockquote
          key={i}
          className="max-w-[40ch] animate-[reveal-failsafe-opacity_0.6s_ease-out_both] font-display text-title"
        >
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="flex items-center gap-4">
          {t.portrait?.src && (
            <Image
              src={t.portrait.src}
              alt={t.portrait.alt}
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
          )}
          <span className="flex flex-col text-nav">
            <span className="font-medium">{t.name}</span>
            <span className="text-fg-2">
              {t.role}, {t.organisation}
            </span>
          </span>
        </figcaption>
      </div>
      {items.length > 1 && (
        <div className="flex items-center gap-3">
          {[
            { label: "Previous testimonial", n: i - 1, Icon: ArrowLeft },
            { label: "Next testimonial", n: i + 1, Icon: ArrowRight },
          ].map(({ label, n, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(n)}
              className={cn(
                "grid size-12 place-items-center rounded-full border border-line transition-colors duration-[var(--dur-hover)]",
                "hover:bg-fg hover:text-bg",
              )}
            >
              <Icon className="size-5" />
            </button>
          ))}
          <span className="label ml-2 text-fg-2" aria-hidden="true">
            {i + 1} / {items.length}
          </span>
        </div>
      )}
    </figure>
  );
}
