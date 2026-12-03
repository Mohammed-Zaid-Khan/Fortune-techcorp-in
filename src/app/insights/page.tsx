import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { InsightsExplorer } from "@/components/templates/InsightsExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { getInsights } from "@/data";

export const metadata: Metadata = {
  title: "Insights",
  description: "Thinking on technology, digital transformation, engineering and product development.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="INSIGHTS" title="Perspectives on building technology that works." seed={51} />
      <InsightsExplorer insights={getInsights()} />
      <FinalCTA />
    </>
  );
}
