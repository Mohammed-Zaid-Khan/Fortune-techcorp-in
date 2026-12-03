import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { VenturesRail } from "@/components/sections/VenturesRail";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Ventures",
  description: "Independent technology ventures built and operated by Fortune Techcorp: StratoOne and Zobay.",
};

export default function VenturesPage() {
  return (
    <>
      <PageHero
        eyebrow="VENTURES"
        title="Building businesses through technology."
        lead="Independent ideas. Purpose-built platforms. Technology ventures designed to solve real-world challenges."
        seed={21}
      />
      <VenturesRail intro={false} />
      <FinalCTA
        heading="Have a venture in mind?"
        body="We build and operate technology businesses. If you are exploring a partnership or a new idea, we would like to hear it."
      />
    </>
  );
}
