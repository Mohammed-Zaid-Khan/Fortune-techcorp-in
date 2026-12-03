import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WorkExplorer } from "@/components/templates/WorkExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { getProjects } from "@/data";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Selected projects and case studies from Fortune Techcorp.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="OUR WORK" title="Thoughtfully built. Purposefully engineered." seed={31} />
      <WorkExplorer projects={getProjects()} />
      <FinalCTA />
    </>
  );
}
