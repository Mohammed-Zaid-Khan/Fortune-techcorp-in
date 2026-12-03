import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Industries } from "@/components/sections/Industries";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Industries",
  description: "How Fortune Techcorp applies its capabilities to specific business sectors.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES"
        title="Capabilities, applied to the way sectors work."
        lead="Technology is only useful when it fits the work. These are the sectors where we have established capabilities."
        seed={41}
      />
      <Industries />
      <FinalCTA />
    </>
  );
}
