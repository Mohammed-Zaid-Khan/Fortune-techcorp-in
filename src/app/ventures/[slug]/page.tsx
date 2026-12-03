import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { DetailBlock } from "@/components/ui/DetailBlock";
import { Section } from "@/components/ui/Section";
import { Visual } from "@/components/ui/Visual";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { getVenture, liveUrl, ventures } from "@/data";
import { staticParams } from "@/lib/utils";

const detailed = ventures.filter((v) => v.kind === "venture");

export function generateStaticParams() {
  return staticParams(detailed.map((v) => v.slug));
}

export async function generateMetadata({ params }: PageProps<"/ventures/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = getVenture(slug);
  return v && v.kind === "venture" ? { title: v.name, description: v.description } : {};
}

export default async function VentureDetailPage({ params }: PageProps<"/ventures/[slug]">) {
  const { slug } = await params;
  const v = getVenture(slug);
  if (!v || v.kind !== "venture") notFound();

  const site = liveUrl(v.website);
  const tone = { a: v.brand.secondary, b: v.brand.primary, line: v.brand.line, hi: v.brand.hi };

  return (
    <>
      <PageHero eyebrow={v.category.toUpperCase()} title={v.name} lead={v.description} seed={v.name.length * 3}>
        {site ? (
          <a
            href={site}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-nav font-medium underline underline-offset-4 hover:text-fg-2"
          >
            {v.website?.label ?? `Visit ${v.name}`}
            <ArrowUpRight className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <PlaceholderTag status="placeholder">{`${v.name} website link pending`}</PlaceholderTag>
        )}
      </PageHero>

      <Section theme="light" padded={false} className="pb-12 md:pb-24">
        <ImageReveal variant="expand" inset={7}>
          <ParallaxMedia amount={8} className="aspect-[4/3] md:aspect-[16/7]">
            <Visual media={v.visual} tone={tone} />
          </ParallaxMedia>
        </ImageReveal>
      </Section>

      {v.overview && (
        <DetailBlock label="Overview" theme="light">
          {v.overview.map((p) => (
            <p key={p} className="max-w-[44ch] font-display text-title">
              {p}
            </p>
          ))}
        </DetailBlock>
      )}

      {v.purpose && (
        <DetailBlock label="Business purpose" theme="light" className="bg-bg-2">
          <p className="max-w-[52ch] text-lead text-fg-2">{v.purpose}</p>
        </DetailBlock>
      )}

      {v.ecosystem && (
        <DetailBlock label="The ecosystem" theme="light">
          <p className="max-w-[52ch] text-lead text-fg-2">{v.ecosystem}</p>
        </DetailBlock>
      )}

      {v.products && (
        <DetailBlock label={v.slug === "zobay" ? "Product portfolio" : "Key product categories"} theme="light" className="bg-bg-2">
          <ul className="grid gap-5 sm:grid-cols-2">
            {v.products.map((p) => {
              const url = liveUrl(p.website);
              return (
                <li
                  key={p.slug}
                  className="flex flex-col gap-3 rounded-[28px] p-6 text-[var(--ink)]"
                  style={{ background: v.brand.primary, ["--ink" as string]: v.brand.ink }}
                >
                  <p className="font-display text-title uppercase">{p.name}</p>
                  <p>{p.summary}</p>
                  {url && (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="w-fit text-nav font-medium underline underline-offset-4">
                      Visit {p.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6">
            <PlaceholderTag status="placeholder">Product descriptions are draft: confirm</PlaceholderTag>
          </div>
        </DetailBlock>
      )}

      <DetailBlock label="Screenshots" theme="light">
        {v.gallery && v.gallery.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {v.gallery.map((g) => (
              <figure key={g.src ?? g.alt} className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-line">
                  <Visual media={g} sizes="(min-width:1024px) 40vw, 100vw" />
                </div>
                <figcaption className="text-nav text-fg-2">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="max-w-[48ch] text-fg-2">Product screenshots will appear here once supplied.</p>
        )}
        <div className="mt-6">
          <PlaceholderTag status="placeholder">Sample screens: replace with real product captures</PlaceholderTag>
        </div>
        <TransitionLink href="/ventures" className="mt-8 inline-block text-nav font-medium underline underline-offset-4">
          All ventures
        </TransitionLink>
      </DetailBlock>

      <FinalCTA heading={`Interested in ${v.name}?`} />
    </>
  );
}
