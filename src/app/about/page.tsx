import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Visual } from "@/components/ui/Visual";
import { FadeUp } from "@/components/animation/FadeUp";
import { TextReveal } from "@/components/animation/TextReveal";
import { DrawLine } from "@/components/animation/DrawLine";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia } from "@/components/animation/Parallax";
import { GroupIntro } from "@/components/sections/GroupIntro";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { capabilities } from "@/data";
import { verifiedTeam } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fortune Techcorp is the technology and digital solutions company of The Fortune Group.",
};

const activities = [
  {
    title: "Digital and technology solutions for businesses",
    body: "We design and engineer software, digital platforms and experiences for organisations that need technology built around how they actually work.",
  },
  {
    title: "Independent technology ventures",
    body: "We build and operate our own technology businesses, including StratoOne and Zobay, each an independent venture with its own identity and products.",
  },
];

const philosophy = [
  "Engineering first. Design and strategy shape what we build, engineering makes it real.",
  "Practical over novel. Technology earns its place by solving a business problem.",
  "Built to evolve. We plan for launch and for what comes after.",
  "Ventures and client work inform each other. What we operate ourselves sharpens what we build for others.",
];

export default function AboutPage() {
  const team = verifiedTeam();
  return (
    <>
      <PageHero eyebrow="ABOUT US" title="We believe technology should move ideas forward." seed={9} />

      <Section theme="light" aria-labelledby="story-title">
        <div className="container-site flex flex-col gap-16 md:gap-24">
          <SectionHeading as="h2" id="story-title" size="headline">
            Our story.
          </SectionHeading>
          <FadeUp className="max-w-[56ch]">
            <p className="text-lead text-fg-2">
              Fortune Techcorp operates as the technology and digital solutions company within The
              Fortune Group. Our work follows two paths, and each strengthens the other.
            </p>
          </FadeUp>
          <ol className="flex flex-col gap-12">
            {activities.map((a, i) => (
              <li key={a.title} className="flex flex-col gap-8">
                <DrawLine />
                <div className="grid-12 gap-y-6">
                  <span className="label col-span-4 text-fg-2 md:col-span-8 lg:col-span-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <TextReveal as="h3" className="col-span-4 font-display text-title uppercase md:col-span-8 lg:col-span-5">
                    {a.title}
                  </TextReveal>
                  <FadeUp className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9">
                    <p className="text-fg-2">{a.body}</p>
                  </FadeUp>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-20 md:mt-28">
          <ImageReveal variant="expand" inset={8}>
            <ParallaxMedia amount={8} className="aspect-[4/3] md:aspect-[16/7]">
              <Visual media={{ alt: "Connected systems", art: "structure", status: "placeholder" }} />
            </ParallaxMedia>
          </ImageReveal>
        </div>
      </Section>

      <Section theme="light" aria-labelledby="vision-title" className="bg-bg-2">
        <div className="container-site grid-12 gap-y-14 md:gap-y-20">
          <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-6">
            <h2 id="vision-title" className="label font-sans text-fg-2">
              Our vision
            </h2>
            <TextReveal as="p" mode="words" className="font-display text-headline uppercase">
              To build meaningful technology that enables businesses, people and industries to move
              forward.
            </TextReveal>
          </div>
          <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-32">
            <h2 className="label font-sans text-fg-2">Our mission</h2>
            <TextReveal as="p" className="font-display text-title">
              To combine thoughtful design, engineering and innovation to turn complex challenges
              into practical digital solutions.
            </TextReveal>
          </div>
        </div>
      </Section>

      <Section theme="light" aria-labelledby="philosophy-title">
        <div className="container-site flex flex-col gap-14">
          <SectionHeading as="h2" id="philosophy-title" size="headline">
            Our philosophy.
          </SectionHeading>
          <PlaceholderTag status="placeholder">Draft copy: confirm with Fortune Techcorp</PlaceholderTag>
          <FadeUp stagger className="grid gap-x-10 gap-y-10 md:grid-cols-2">
            {philosophy.map((p) => (
              <p key={p} data-fade-item className="border-t border-line pt-5 text-lead">
                {p}
              </p>
            ))}
          </FadeUp>
        </div>
      </Section>

      <GroupIntro />

      {team.length > 0 && (
        <Section theme="light" aria-labelledby="team-title" className="bg-bg-2">
          <div className="container-site flex flex-col gap-14">
            <SectionHeading as="h2" id="team-title" size="headline">
              Leadership and team.
            </SectionHeading>
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((p) => (
                <li key={p.name} className="flex flex-col gap-4">
                  {p.portrait?.src && (
                    <Image src={p.portrait.src} alt={p.portrait.alt} width={640} height={800} className="aspect-[4/5] w-full rounded-[28px] object-cover" />
                  )}
                  <p className="font-display text-title">{p.name}</p>
                  <p className="text-fg-2">{p.role}</p>
                  {p.bio && <p className="text-fg-2">{p.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <Section theme="light" aria-labelledby="caps-title">
        <div className="container-site flex flex-col gap-14">
          <SectionHeading as="h2" id="caps-title" size="headline">
            What we bring.
          </SectionHeading>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <li key={c.id} className="flex flex-col gap-3 border-t border-line pt-5">
                <span className="label text-fg-2 tabular-nums">{c.index}</span>
                <TransitionLink href={c.href} className="font-display text-title hover:underline">
                  {c.title}
                </TransitionLink>
                <p className="text-fg-2">{c.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
