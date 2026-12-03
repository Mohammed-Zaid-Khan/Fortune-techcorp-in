import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { DetailBlock, PointGrid } from "@/components/ui/DetailBlock";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { getIndustries, getIndustry, getProjects, serviceTitle } from "@/data";
import { staticParams } from "@/lib/utils";

export function generateStaticParams() {
  return staticParams(getIndustries().map((i) => i.slug));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = getIndustry(slug);
  return i ? { title: i.name, description: i.short } : {};
}

export default async function IndustryDetailPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const projects = getProjects().filter((p) => p.industry === ind.slug).slice(0, 2);

  return (
    <>
      <PageHero eyebrow="INDUSTRY" title={ind.name} lead={ind.short} seed={ind.name.length * 2} />

      <DetailBlock label="Introduction" theme="light">
        <p className="max-w-[46ch] font-display text-title">{ind.description}</p>
        <PlaceholderTag status="placeholder">Draft copy</PlaceholderTag>
      </DetailBlock>
      <DetailBlock label="Business challenges" theme="light" className="bg-bg-2">
        <PointGrid items={ind.challenges} />
      </DetailBlock>
      <DetailBlock label="Relevant solutions" theme="light">
        <PointGrid items={ind.solutions} />
      </DetailBlock>
      <DetailBlock label="Capabilities used" theme="light" className="bg-bg-2">
        <ul className="flex flex-wrap gap-2">
          {ind.capabilities.map((c) => (
            <li key={c}>
              <TransitionLink
                href={`/services/${c}`}
                className="inline-block rounded-full border border-line px-4 py-2 text-nav transition-colors hover:bg-fg hover:text-bg"
              >
                {serviceTitle(c)}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </DetailBlock>

      {projects.length > 0 && (
        <DetailBlock label="Relevant projects" theme="light">
          <div className="grid gap-10 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </DetailBlock>
      )}

      <FinalCTA heading={`Technology for ${ind.name}.`} />
    </>
  );
}
