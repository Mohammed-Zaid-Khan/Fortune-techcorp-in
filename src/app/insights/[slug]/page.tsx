import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { DetailBlock } from "@/components/ui/DetailBlock";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Section } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { getInsight, getInsights, insightCategories } from "@/data";
import { staticParams } from "@/lib/utils";

export function generateStaticParams() {
  return staticParams(getInsights().map((a) => a.slug));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();

  const cat = insightCategories.find((c) => c.value === a.category)?.label ?? a.category;
  const related = (a.related ?? []).map(getInsight).filter((x) => x !== undefined);

  return (
    <>
      <PageHero eyebrow={cat.toUpperCase()} title={a.title} lead={a.excerpt} seed={a.slug.length * 4}>
        <PlaceholderTag status={a.status}>Placeholder article</PlaceholderTag>
      </PageHero>

      <Section theme="light" padded={false} className="py-16 md:py-24">
        <article className="container-site">
          <div className="mx-auto flex max-w-[65ch] flex-col gap-6 text-body">
            {a.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      </Section>

      {related.length > 0 && (
        <DetailBlock label="Related articles" theme="light" className="bg-bg-2">
          <ul className="flex flex-col gap-4">
            {related.map((r) => (
              <li key={r.slug}>
                <TransitionLink href={`/insights/${r.slug}`} className="font-display text-title underline-offset-4 hover:underline">
                  {r.title}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </DetailBlock>
      )}

      <FinalCTA />
    </>
  );
}
