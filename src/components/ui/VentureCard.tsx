import { ArrowUpRight } from "lucide-react";
import type { Venture } from "@/data/types";
import { liveUrl } from "@/data";
import { cn } from "@/lib/utils";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Visual } from "@/components/ui/Visual";
import { TransitionLink } from "@/components/providers/TransitionProvider";

/**
 * Venture card. Each venture gets its OWN composition and palette so they
 * never read as modules of one product:
 *   StratoOne  structured, enterprise: framed plan on a deep-blue ground
 *   Zobay      expressive: full-bleed signal art, oversized name
 *   Future     open: light neutral, dashed outline, horizon
 * Whole card is one stretched link; the venture's external site (only when
 * verified) sits above it.
 */
export function VentureCard({ venture, className }: { venture: Venture; className?: string }) {
  const { brand } = venture;
  const external = liveUrl(venture.website);
  const future = venture.kind === "future";
  const href = future ? "/ventures#future-ventures" : `/ventures/${venture.slug}`;
  const tone = { a: brand.secondary, b: brand.primary, line: brand.line, hi: brand.hi };

  const arrow = (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-full border border-current transition-colors duration-[var(--dur-button)] ease-out-expo group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent"
    >
      <ArrowUpRight className="size-5 transition-transform duration-[var(--dur-button)] ease-out-expo group-hover:rotate-45" />
    </span>
  );

  const link = (
    <TransitionLink href={href} className="after:absolute after:inset-0 after:content-['']">
      <span className="sr-only">{venture.cta}: </span>
      {venture.name}
    </TransitionLink>
  );

  const externalLink = external && (
    <a
      href={external}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 text-nav underline underline-offset-4 transition-colors hover:text-accent"
    >
      {venture.website?.label ?? `Visit ${venture.name}`}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );

  const monogram = (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full border border-current font-display text-lg"
      >
        {venture.name[0]}
      </span>
      <PlaceholderTag status={venture.logo?.status ?? "placeholder"}>Logo placeholder</PlaceholderTag>
    </span>
  );

  const base =
    "group relative isolate w-full overflow-hidden rounded-[20px] md:rounded-[28px] h-[min(74svh,46rem)] calm:h-auto calm:min-h-[26rem] sm:calm:min-h-[32rem]";
  const hover =
    "pointer-events-none absolute inset-0 -z-0 bg-white/0 transition-colors duration-700 group-hover:bg-white/[0.05]";

  if (venture.slug === "stratoone") {
    return (
      <article
        data-cursor="EXPLORE"
        className={cn(base, "grid text-white md:grid-cols-[1fr_1.15fr]", className)}
        style={{ background: brand.secondary }}
      >
        <span aria-hidden="true" className={hover} />
        <div className="relative flex flex-col justify-between gap-8 p-5 sm:gap-10 sm:p-7 md:p-10">
          <div className="flex flex-col gap-5 sm:gap-6">
            {monogram}
            <p className="label text-white/70">{venture.category}</p>
          </div>
          <div className="flex flex-col gap-4 sm:gap-5">
            <h3 className="font-display text-[clamp(1.85rem,5vw,4.75rem)] uppercase leading-[0.95] tracking-[-0.03em] transition-transform duration-[var(--dur-image)] ease-out-expo group-hover:translate-x-2">
              {link}
            </h3>
            <p className="max-w-[36ch] text-white/75">{venture.description}</p>
            <div className="flex items-center justify-between gap-4">
              {arrow}
              {externalLink}
            </div>
          </div>
        </div>
        <div className="relative m-3 min-h-64 overflow-hidden rounded-[20px] border border-white/20 md:m-4">
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]">
            <Visual media={venture.visual} tone={tone} sizes="(min-width:1024px) 40vw, 90vw" />
          </div>
        </div>
      </article>
    );
  }

  if (!future) {
    return (
      <article
        data-cursor="EXPLORE"
        className={cn(base, "flex flex-col justify-between text-white", className)}
        style={{ background: brand.secondary }}
      >
        <div className="absolute inset-0 -z-10 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]">
          <Visual media={venture.visual} tone={tone} sizes="(min-width:1024px) 64vw, 90vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />
        <span aria-hidden="true" className={hover} />
        <div className="flex items-start justify-between gap-4 p-5 sm:p-7 md:p-10">
          {monogram}
          <p className="label text-white/80">{venture.category}</p>
        </div>
        <div className="flex flex-col gap-4 p-5 sm:gap-5 sm:p-7 md:p-10">
          <h3 className="font-display text-[clamp(2.5rem,10.5vw,10rem)] font-medium uppercase leading-[0.85] tracking-[-0.05em] transition-transform duration-[var(--dur-image)] ease-out-expo group-hover:translate-x-3">
            {link}
          </h3>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[44ch] text-white/85">{venture.description}</p>
            <div className="flex items-center gap-5">
              {externalLink}
              {arrow}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-cursor="EXPLORE"
      data-theme="light"
      className={cn(base, "flex flex-col justify-between border border-dashed border-fg/30 bg-bg-2", className)}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-fg/0 transition-colors duration-700 group-hover:bg-fg/[0.04]" />
      <div className="relative flex flex-col gap-4 p-5 sm:gap-5 sm:p-7 md:p-10">
        <p className="label text-fg-2">{venture.category}</p>
        <h3 className="font-display text-[clamp(1.85rem,4.5vw,4.25rem)] uppercase leading-[0.95] tracking-[-0.03em] transition-transform duration-[var(--dur-image)] ease-out-expo group-hover:translate-x-2">
          {link}
        </h3>
        <p className="max-w-[34ch] text-fg-2">{venture.description}</p>
        <div className="text-fg">{arrow}</div>
      </div>
      <div className="relative h-[42%] min-h-48 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]">
          <Visual media={venture.visual} tone={tone} sizes="(min-width:1024px) 40vw, 90vw" />
        </div>
      </div>
    </article>
  );
}
