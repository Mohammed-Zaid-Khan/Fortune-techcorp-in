"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { company } from "@/data/site";
import { useMotionTier } from "@/hooks/useMotionTier";
import { useWebGL } from "@/hooks/useWebGL";
import { NodeField } from "@/components/brand/NodeField";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animation/FadeUp";
import { TextReveal } from "@/components/animation/TextReveal";
import type { SceneState } from "./HeroScene";

/** WebGL is deferred: it never blocks first paint and is code-split away from every other route. */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const labels = ["Technology", "Engineering", "Digital Innovation"];

/**
 * Section 01 - cinematic hero.
 *
 * Load sequence (~2s, never blocks interaction): near-black, a point of
 * light, lines emerge from the centre, the structure forms, headline
 * reveals line by line, then supporting text and CTAs.
 *
 * Scroll (desktop): hero pins for a short scrub, the structure recedes
 * and expands, the headline scales slightly. Tablet: same scrub, no pin.
 * Phones / reduced motion / no WebGL: static node-field artwork.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const scene = useRef<SceneState>({ intro: 0, scroll: 0, px: 0, py: 0 });
  const tier = useMotionTier();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const showScene = webgl && (tier === "full" || tier === "lite");

  useGSAP(
    () => {
      const el = root.current;
      const body = content.current;
      if (!el || !body) return;
      const s = scene.current;

      // Render loop only while on screen.
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => setActive(self.isActive),
      });

      const mm = gsap.matchMedia();

      mm.add(mq.motionOK, () => {
        gsap.to(s, { intro: 1, duration: 2.1, ease: "power2.inOut", delay: 0.15 });
      });
      mm.add(mq.reduce, () => {
        s.intro = 1;
      });

      mm.add({ lite: mq.lite, full: mq.full }, (ctx) => {
        const full = Boolean(ctx.conditions?.full);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: full ? "+=90%" : "bottom top",
            pin: full,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
        tl.to(s, { scroll: 1, ease: "none" }, 0).to(
          body,
          { scale: 1.05, yPercent: full ? -6 : -12, opacity: 0.15, ease: "none", transformOrigin: "0% 100%" },
          0,
        );
      });

      mm.add(mq.full, () => {
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          s.px = (e.clientX / window.innerWidth) * 2 - 1;
          s.py = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100dvh] flex-col justify-end overflow-hidden"
    >
      {/* Layers: static artwork (fallback) / WebGL structure / legibility vignette */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <NodeField
          className={cn(
            "absolute inset-0 size-full text-fg/[0.12] transition-opacity duration-1000",
            ready ? "opacity-0" : "opacity-100",
          )}
          count={30}
          seed={7}
        />
        {showScene && (
          <div className="absolute inset-0">
            <HeroScene
              state={scene}
              detail={tier === "full" ? 1 : 0}
              active={active}
              onReady={() => setReady(true)}
            />
          </div>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,26,23,0.9)_0%,rgba(30,26,23,0.4)_55%,rgba(30,26,23,0)_100%),linear-gradient(to_top,rgba(30,26,23,0.92)_0%,rgba(30,26,23,0)_45%)]" />
      </div>

      <div ref={content} className="container-site relative pb-10 pt-28 md:pb-16 md:pt-24">
        <FadeUp y={14} delay={0.7}>
          <p className="label mb-6 text-fg-2 md:mb-8">{company.eyebrow}</p>
        </FadeUp>

        <TextReveal
          as="h1"
          id="hero-title"
          on="load"
          delay={0.9}
          className="max-w-[16em] font-display text-masthead uppercase"
        >
          We build technology that moves businesses forward.
        </TextReveal>

        <div className="mt-8 flex flex-col gap-10 md:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[48ch] flex-col gap-8">
            <FadeUp delay={1.5}>
              <p className="text-lead text-fg-2">
                We engineer digital products, create intelligent systems and deliver technology
                solutions that help businesses evolve.
              </p>
            </FadeUp>
            <FadeUp delay={1.65} className="flex flex-wrap gap-3">
              <Button href="/work" variant="accent" size="lg">
                Explore Our Work
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Start a Project
              </Button>
            </FadeUp>
          </div>

          <FadeUp delay={1.8}>
            <ul className="label flex flex-wrap gap-x-8 gap-y-2 text-fg-2">
              {labels.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
