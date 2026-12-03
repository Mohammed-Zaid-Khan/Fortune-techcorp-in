import { Hero } from "@/components/sections/hero/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Impact } from "@/components/sections/Impact";
import { VenturesRail } from "@/components/sections/VenturesRail";
import { Capabilities } from "@/components/sections/Capabilities";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Partners } from "@/components/sections/Partners";
import { GroupIntro } from "@/components/sections/GroupIntro";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Impact />
      <VenturesRail />
      <Capabilities />
      <SelectedWork />
      <Industries />
      <Process />
      <Partners />
      <GroupIntro />
      <FinalCTA />
    </>
  );
}
