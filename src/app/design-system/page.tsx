import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animation/TextReveal";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { ParallaxMedia, ParallaxLayer } from "@/components/animation/Parallax";
import { HorizontalScroll } from "@/components/animation/HorizontalScroll";
import { StickyStack } from "@/components/animation/StickyStack";
import { Marquee } from "@/components/animation/Marquee";
import { NodeField } from "@/components/brand/NodeField";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const swatches = [
  ["bg", "var(--bg)"],
  ["bg-2", "var(--bg-2)"],
  ["surface", "var(--surface)"],
  ["fg", "var(--fg)"],
  ["fg-2", "var(--fg-2)"],
  ["accent", "var(--accent)"],
  ["accent-text", "var(--accent-text)"],
] as const;

const typeScale = [
  ["text-hero", "text-hero", "uppercase", "Hero 100-150px"],
  ["text-display", "text-display", "uppercase", "Section 64-100px"],
  ["text-title", "text-title", "", "Title"],
  ["text-lead", "text-lead", "", "Lead paragraph"],
  ["text-body", "text-body", "", "Body copy runs 16-19px for comfortable reading."],
  ["text-nav", "text-nav", "", "Navigation 13-15px"],
  ["label", "label", "", "Small label 10-12px"],
] as const;

function SwatchRow() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
      {swatches.map(([name, value]) => (
        <div key={name} className="flex flex-col gap-2">
          <div className="h-20 rounded-xl border border-line" style={{ background: value }} />
          <p className="label text-fg-2">{name}</p>
        </div>
      ))}
    </div>
  );
}

const stackCards = [
  ["01", "Pinned one", "from-[#0d2538] to-[#168bcb]"],
  ["02", "Slides over", "from-[#24160a] to-[#f28c28]"],
  ["03", "And again", "from-[#1e1a17] to-[#72c943]"],
] as const;

export default function DesignSystemPage() {
  return (
    <>
      <Section theme="dark" className="relative min-h-[80svh] overflow-hidden pt-40">
        <NodeField className="absolute inset-0 size-full text-fg/[0.08]" seed={3} />
        <div className="container-site relative">
          <SectionHeading eyebrow="Fortune Techcorp / Foundation" as="h1" size="hero">
            Design system
          </SectionHeading>
          <p className="mt-8 max-w-[52ch] text-lead text-fg-2">
            Living reference for tokens and motion primitives. Every block below
            is the real component used by the site.
          </p>
        </div>
      </Section>

      <Section theme="dark">
        <div className="container-site flex flex-col gap-10">
          <p className="label text-fg-2">Colour - dark</p>
          <SwatchRow />
        </div>
      </Section>

      <Section theme="light">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-10">
            <p className="label text-fg-2">Colour - light</p>
            <SwatchRow />
          </div>
          <div className="flex flex-col gap-8">
            <p className="label text-fg-2">Type scale (fluid, clamp)</p>
            {typeScale.map(([token, cls, extra, sample]) => (
              <div key={token} className="grid-12 items-baseline gap-y-2 border-t border-line pt-6">
                <p className="label col-span-4 text-fg-2 md:col-span-2">{token}</p>
                <p className={`col-span-4 font-display md:col-span-6 lg:col-span-10 ${cls} ${extra}`}>
                  {sample === "Hero 100-150px" || sample === "Section 64-100px" ? "Move forward" : sample}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <p className="label text-fg-2">Buttons</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/" variant="solid">Solid</Button>
              <Button href="/" variant="accent">Accent</Button>
              <Button href="/" variant="outline">Outline</Button>
              <Button href="/" variant="solid" size="sm">Small</Button>
              <Button href="/" variant="accent" size="lg">Large</Button>
              <Button variant="outline" arrow={false}>No arrow</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section theme="dark">
        <div className="container-site flex flex-col gap-16">
          <p className="label text-fg-2">Motion - text reveals</p>
          <TextReveal as="h2" mode="lines" className="font-display text-display uppercase">
            Mask-based line reveal rises line by line into place.
          </TextReveal>
          <TextReveal as="p" mode="words" className="max-w-[28ch] font-display text-title">
            Word by word reveals suit shorter statements and supporting copy.
          </TextReveal>
          <TextReveal as="p" mode="chars" className="font-display text-title uppercase">
            Characters only where justified
          </TextReveal>
        </div>
      </Section>

      <Section theme="light">
        <div className="container-site flex flex-col gap-10">
          <p className="label text-fg-2">Motion - image reveals & parallax</p>
          <div className="grid gap-6 md:grid-cols-3">
            <ImageReveal variant="clip" className="rounded-3xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#0d2538] to-[#168bcb]" />
            </ImageReveal>
            <ImageReveal variant="scale" className="rounded-3xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#24160a] to-[#f28c28]" />
            </ImageReveal>
            <ParallaxMedia amount={10} className="aspect-[4/5] rounded-3xl">
              <div className="size-full bg-gradient-to-br from-[#1e1a17] to-[#9860a8]" />
            </ParallaxMedia>
          </div>
          <ImageReveal variant="expand" className="mt-10">
            <div className="relative aspect-[16/7] bg-bg-2">
              <NodeField className="absolute inset-0 size-full text-fg/30" count={40} seed={21} />
              <ParallaxLayer depth="decoration" className="absolute left-[12%] top-[20%]">
                <span className="label rounded-full border border-fg/40 px-3 py-1.5">Decoration layer</span>
              </ParallaxLayer>
            </div>
          </ImageReveal>
        </div>
      </Section>

      <Section theme="dark" padded={false} className="py-24">
        <div className="container-site mb-10">
          <p className="label text-fg-2">Motion - marquee</p>
        </div>
        <Marquee speed={30} className="font-display text-title uppercase">
          {["Engineering", "Design", "Ventures", "Intelligent systems", "Digital experiences"].map((t) => (
            <span key={t} className="flex items-center gap-12 whitespace-nowrap">
              {t}
              <span aria-hidden="true" className="h-px w-12 bg-fg/40" />
            </span>
          ))}
        </Marquee>
      </Section>

      <Section theme="light">
        <div className="container-site">
          <p className="label mb-10 text-fg-2">Motion - sticky stacking cards</p>
          <StickyStack>
            {stackCards.map(([n, title, grad]) => (
              <div
                key={n}
                className={`flex h-[60svh] flex-col justify-between rounded-3xl bg-gradient-to-br p-8 text-white md:p-12 ${grad}`}
              >
                <span className="label">{n}</span>
                <p className="font-display text-display uppercase">{title}</p>
              </div>
            ))}
          </StickyStack>
        </div>
      </Section>

      <Section theme="dark" padded={false}>
        <HorizontalScroll>
          <div className="flex w-[100vw] shrink-0 items-center px-[var(--gutter)] calm:snap-center calm:py-20 calm:w-[85vw]">
            <p className="label text-fg-2">Motion - horizontal pinned section (scroll or drag)</p>
          </div>
          {["One", "Two", "Three"].map((t, i) => (
            <div
              key={t}
              data-cursor="EXPLORE"
              className="flex w-[78vw] shrink-0 items-center px-4 calm:snap-center calm:py-10 md:w-[60vw]"
            >
              <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-3xl border border-line bg-surface p-8">
                <span className="label text-fg-2">0{i + 1}</span>
                <p className="font-display text-display uppercase">{t}</p>
              </div>
            </div>
          ))}
          <div className="w-[20vw] shrink-0 calm:hidden" />
        </HorizontalScroll>
      </Section>
    </>
  );
}
