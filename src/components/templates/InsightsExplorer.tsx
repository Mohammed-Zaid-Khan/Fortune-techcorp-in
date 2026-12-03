"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Insight } from "@/data/types";
import { insightCategories } from "@/data/insights";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { TransitionLink } from "@/components/providers/TransitionProvider";

const label = (v: string) => insightCategories.find((c) => c.value === v)?.label ?? v;

/** Article listing with category filter and text search (title, excerpt, category). */
export function InsightsExplorer({ insights }: { insights: Insight[] }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = insights.filter(
    (a) =>
      (cat === "all" || a.category === cat) &&
      (!needle ||
        `${a.title} ${a.excerpt} ${label(a.category)}`.toLowerCase().includes(needle)),
  );
  const options = [{ value: "all", label: "All" }, ...insightCategories];

  return (
    <Section theme="light" padded={false} className="py-12 md:py-24">
      <div className="container-site flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                aria-pressed={cat === o.value}
                onClick={() => setCat(o.value)}
                className={cn(
                  "h-11 rounded-full border px-5 text-nav font-medium transition-colors duration-[var(--dur-hover)]",
                  cat === o.value ? "border-accent bg-accent text-on-accent" : "border-line text-fg hover:border-fg",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="flex w-full flex-col gap-2 md:w-80">
            <label htmlFor="insights-search" className="label text-fg-2">
              Search articles
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-fg-2" />
              <input
                id="insights-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by title or topic"
                className="h-12 w-full border-b border-fg/40 bg-transparent pl-7 text-body outline-none transition-colors placeholder:text-fg-2 focus:border-fg"
              />
            </div>
          </div>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {shown.length} {shown.length === 1 ? "article" : "articles"} found
        </p>

        {shown.length > 0 ? (
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => (
              <li key={a.slug}>
                <article className="group relative flex h-full flex-col gap-4 border-t border-line pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="label text-fg-2">{label(a.category)}</p>
                    <PlaceholderTag status={a.status}>Placeholder</PlaceholderTag>
                  </div>
                  <h3 className="font-display text-title">
                    <TransitionLink
                      href={`/insights/${a.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {a.title}
                    </TransitionLink>
                  </h3>
                  <p className="text-fg-2">{a.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-nav font-medium">
                    Read article
                    <ArrowUpRight className="size-4 transition-transform duration-[var(--dur-hover)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex max-w-[52ch] flex-col items-start gap-4 border-t border-line pt-10">
            <p className="text-lead text-fg-2">
              {insights.length === 0
                ? "Articles will appear here as they are published."
                : "No articles match your search."}
            </p>
            {insights.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setCat("all");
                }}
                className="text-nav font-medium underline underline-offset-4"
              >
                Clear search and filters
              </button>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
