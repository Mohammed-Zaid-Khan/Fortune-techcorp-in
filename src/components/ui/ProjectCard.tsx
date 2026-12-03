import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { categoryLabel, industryName } from "@/data";
import { cn } from "@/lib/utils";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Visual } from "@/components/ui/Visual";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { TransitionLink } from "@/components/providers/TransitionProvider";

const aspects = {
  wide: "aspect-[16/10]",
  tall: "aspect-[4/5]",
  square: "aspect-square",
} as const;

/**
 * Editorial project card: clip-path image reveal, internal parallax, cursor
 * label VIEW. Supporting details are always visible on touch/tablet and
 * slide in on hover on desktop.
 */
export function ProjectCard({
  project,
  className,
  priority,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  const href = `/work/${project.slug}`;
  return (
    <article className={cn("group flex flex-col gap-5", className)}>
      <TransitionLink
        href={href}
        data-cursor="VIEW"
        aria-label={`${project.title}: view case study`}
        className="block rounded-[20px] md:rounded-[28px]"
      >
        <ImageReveal variant="clip" className="rounded-[20px] md:rounded-[28px]">
          <ParallaxMedia amount={6} className={aspects[project.layout]}>
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]">
              <Visual
                media={project.cover}
                priority={priority}
                sizes="(min-width:1024px) 60vw, 100vw"
              />
            </div>
          </ParallaxMedia>
        </ImageReveal>
      </TransitionLink>

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-title uppercase transition-transform duration-[var(--dur-image)] ease-out-expo group-hover:translate-x-2">
              {project.title}
            </h3>
            <p className="text-fg-2">{project.client}</p>
          </div>
          <PlaceholderTag status={project.status}>Placeholder</PlaceholderTag>
        </div>
        <p className="label flex flex-wrap gap-x-4 gap-y-1 text-fg-2 transition-[opacity,transform] duration-500 ease-out-expo full:translate-y-1 full:opacity-0 full:group-focus-within:translate-y-0 full:group-focus-within:opacity-100 full:group-hover:translate-y-0 full:group-hover:opacity-100">
          <span>{industryName(project.industry)}</span>
          <span>{categoryLabel(project.category)}</span>
        </p>
        <p className="max-w-[52ch] text-fg-2">{project.summary}</p>
        <TransitionLink
          href={href}
          className="inline-flex w-fit items-center gap-2 text-nav font-medium underline-offset-4 hover:underline"
        >
          View Case Study
          <ArrowUpRight className="size-4 transition-transform duration-[var(--dur-hover)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </TransitionLink>
      </div>
    </article>
  );
}
