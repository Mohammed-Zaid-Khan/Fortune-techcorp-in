import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { DetailBlock, PointGrid } from "@/components/ui/DetailBlock";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { getProjects, getService, processStages, services } from "@/data";
import { staticParams } from "@/lib/utils";

export function generateStaticParams() {
  return staticParams(services.map((s) => s.slug));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = getProjects().filter((p) => p.services.includes(s.slug)).slice(0, 2);
  const tech = s.technologies;

  return (
    <>
      <PageHero eyebrow="SERVICE" title={s.title} lead={s.short} seed={s.title.length} />

      <DetailBlock label="Overview" theme="light">
        <p className="max-w-[44ch] font-display text-title">{s.intro}</p>
        <PlaceholderTag status={s.status === "draft" ? "placeholder" : s.status}>Draft copy</PlaceholderTag>
      </DetailBlock>

      <DetailBlock label="Problems we address" theme="light" className="bg-bg-2">
        <PointGrid items={s.problems} />
      </DetailBlock>

      <DetailBlock label="What we deliver" theme="light">
        <PointGrid items={s.deliverables} />
      </DetailBlock>

      {tech.items.length > 0 ? (
        <DetailBlock label="Relevant technologies" theme="light" className="bg-bg-2">
          <ul className="flex flex-wrap gap-2">
            {tech.items.map((t) => (
              <li key={t} className="rounded-full border border-line px-4 py-2 text-nav">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <PlaceholderTag status={tech.status}>Sample technology list</PlaceholderTag>
          </div>
        </DetailBlock>
      ) : (
        <DetailBlock label="Relevant technologies" theme="light" className="bg-bg-2">
          <p className="max-w-[48ch] text-fg-2">
            We choose technologies around each project&apos;s needs.
          </p>
          <PlaceholderTag status={tech.status}>Technology list not yet confirmed</PlaceholderTag>
        </DetailBlock>
      )}

      <DetailBlock label="Our approach" theme="light">
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {processStages.map((p) => (
            <li key={p.index} className="flex flex-col gap-2 border-t border-line pt-4">
              <span className="label text-fg-2 tabular-nums">{p.index}</span>
              <span className="font-display text-title uppercase">{p.title}</span>
              <span className="text-fg-2">{p.description}</span>
            </li>
          ))}
        </ol>
      </DetailBlock>

      {related.length > 0 && (
        <DetailBlock label="Related projects" theme="light" className="bg-bg-2">
          <div className="grid gap-10 md:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </DetailBlock>
      )}

      <FinalCTA heading={`Talk to us about ${s.title}.`} />
    </>
  );
}
