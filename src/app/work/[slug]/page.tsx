import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { DetailBlock, PointGrid } from "@/components/ui/DetailBlock";
import { Section } from "@/components/ui/Section";
import { Visual } from "@/components/ui/Visual";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { categoryLabel, getProject, getProjects, industryName, serviceTitle } from "@/data";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { staticParams } from "@/lib/utils";

export function generateStaticParams() {
  return staticParams(getProjects().map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const cs = p.caseStudy;
  const related = (p.related ?? []).map(getProject).filter((x) => x !== undefined);

  return (
    <>
      <PageHero
        eyebrow={`${industryName(p.industry)}  /  ${categoryLabel(p.category)}`.toUpperCase()}
        title={p.title}
        lead={p.summary}
        seed={p.slug.length * 5}
      >
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-nav text-fg-2">
          <span>Client: {p.client}</span>
          <span>Services: {p.services.map(serviceTitle).join(", ")}</span>
          <PlaceholderTag status={p.status}>Placeholder project</PlaceholderTag>
        </div>
      </PageHero>

      <Section theme="light" padded={false} className="pb-12 md:pb-24">
        <ImageReveal variant="expand" inset={7}>
          <ParallaxMedia amount={8} className="aspect-[4/3] md:aspect-[16/8]">
            <Visual media={p.cover} priority />
          </ParallaxMedia>
        </ImageReveal>
      </Section>

      {cs && (
        <>
          <DetailBlock label="Project overview" theme="light">
            <p className="max-w-[46ch] font-display text-title">{cs.overview}</p>
          </DetailBlock>
          <DetailBlock label="Business challenge" theme="light" className="bg-bg-2">
            <p className="max-w-[52ch] text-lead text-fg-2">{cs.challenge}</p>
          </DetailBlock>
          <DetailBlock label="Objectives" theme="light">
            <PointGrid items={cs.objectives} />
          </DetailBlock>
          <DetailBlock label="Strategy" theme="light" className="bg-bg-2">
            <p className="max-w-[52ch] text-lead text-fg-2">{cs.strategy}</p>
          </DetailBlock>
          <DetailBlock label="Design and development approach" theme="light">
            <p className="max-w-[52ch] text-lead text-fg-2">{cs.approach}</p>
          </DetailBlock>
          <DetailBlock label="Final solution" theme="light" className="bg-bg-2">
            <p className="max-w-[52ch] text-lead text-fg-2">{cs.solution}</p>
          </DetailBlock>

          <Section theme="light" padded={false} className="py-16 md:py-24">
            <div className="container-site flex flex-col gap-6">
              <h2 className="label font-sans text-fg-2">Screenshots and demonstrations</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {cs.screenshots.map((m) => (
                  <ImageReveal key={m.alt} variant="clip" className="rounded-[28px]">
                    <div className="relative aspect-[16/10]">
                      <Visual media={m} sizes="(min-width:768px) 50vw, 100vw" />
                    </div>
                  </ImageReveal>
                ))}
              </div>
            </div>
          </Section>

          <DetailBlock label="Technology used" theme="light" className="bg-bg-2">
            {cs.technologies.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {cs.technologies.map((t) => (
                  <li key={t} className="rounded-full border border-line px-4 py-2 text-nav">
                    {t}
                  </li>
                ))}
              </ul>
            ) : (
              <PlaceholderTag status="placeholder">Technology list not yet confirmed</PlaceholderTag>
            )}
          </DetailBlock>

          {(cs.outcomes.items.length > 0 || SHOW_PLACEHOLDERS) && (
            <DetailBlock label="Verified outcomes" theme="light">
              {cs.outcomes.items.length > 0 ? (
                <ul className="grid gap-8 sm:grid-cols-2">
                  {cs.outcomes.items.map((o) => (
                    <li key={o.label} className="flex flex-col gap-2 border-t border-line pt-4">
                      {o.value && <span className="font-display text-display leading-none">{o.value}</span>}
                      <span className="text-fg-2">{o.label}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <PlaceholderTag status="placeholder">No verified outcomes published</PlaceholderTag>
              )}
            </DetailBlock>
          )}
        </>
      )}

      {related.length > 0 && (
        <DetailBlock label="Related projects" theme="light" className="bg-bg-2">
          <div className="grid gap-10 md:grid-cols-2">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} />
            ))}
          </div>
        </DetailBlock>
      )}

      <FinalCTA />
    </>
  );
}
