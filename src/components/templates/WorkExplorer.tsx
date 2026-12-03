"use client";

import { useState } from "react";
import type { Project } from "@/data/types";
import { workCategories } from "@/data/work";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

/** Filterable portfolio. Filter state is local; every filter button is a real, keyboard-operable toggle. */
export function WorkExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const options = [{ value: "all", label: "All" }, ...workCategories];

  return (
    <Section theme="light" padded={false} className="py-12 md:py-24">
      <div className="container-site flex flex-col gap-10 md:gap-14">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={filter === o.value}
              onClick={() => setFilter(o.value)}
              className={cn(
                "h-11 rounded-full border px-5 text-nav font-medium transition-colors duration-[var(--dur-hover)]",
                filter === o.value
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line text-fg hover:border-fg",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {shown.length} {shown.length === 1 ? "project" : "projects"} shown
        </p>

        {shown.length > 0 ? (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} className={i % 2 === 1 ? "md:mt-24" : undefined} />
            ))}
          </div>
        ) : (
          <div className="flex max-w-[52ch] flex-col items-start gap-6 border-t border-line pt-10">
            <p className="text-lead text-fg-2">
              {projects.length === 0
                ? "Case studies are being prepared. Check back soon, or tell us about your project."
                : "No projects in this category yet."}
            </p>
            {projects.length === 0 ? (
              <Button href="/contact" variant="solid">
                Start a Project
              </Button>
            ) : (
              <Button onClick={() => setFilter("all")} variant="outline" arrow={false}>
                Show all projects
              </Button>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
