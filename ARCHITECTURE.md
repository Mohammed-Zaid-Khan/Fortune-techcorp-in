# Architecture

## Routes (`src/app`)

`/` home (11 sections) · `/about` · `/services` + `/services/[slug]` (8) · `/ventures` + `/ventures/[slug]` (StratoOne, Zobay) · `/work` + `/work/[slug]` · `/industries` + `/industries/[slug]` · `/insights` + `/insights/[slug]` · `/contact` · `/design-system` (internal, disallowed in robots) · `not-found`.

Dynamic routes use `generateStaticParams` through `staticParams()` (`lib/utils.ts`), which returns a `none` sentinel when empty so the build passes; the page then calls `notFound()`.

## Layers

- `data/`: typed content (ventures, services, work, industries, insights, impact, partners, team, site). Accessors in `data/index.ts` filter by status and `SHOW_PLACEHOLDERS`.
- `lib/`: `motion.ts` (durations, eases, staggers, media queries), `motion-store.ts` (tier), `gsap.ts` (plugin registration), `config.ts` (env), `utils.ts`, `webgl.ts`.
- `components/providers`: `ScrollEngine` (Lenis), `TransitionProvider` (page transitions, `TransitionLink`).
- `components/animation`: reusable primitives (TextReveal, FadeUp, ImageReveal, Parallax, HorizontalScroll, StickyStack, Marquee, CountUp, DrawLine, SheetSection, ConvergeLines, CustomCursor, ScrollProgress).
- `components/ui`: Button, Section, SectionHeading, Visual, cards, PageHero, DetailBlock.
- `components/sections`: homepage sections; `hero/` holds the R3F scene.
- `components/layout`: Header, NavigationOverlay, Footer, SiteChrome, BackToTop.
- `components/templates`, `components/forms`: explorers (work, insights, services nav) and the validated contact form.
- `components/brand`: temporary logo, NodeField, procedural ArtPlaceholder.

## Design system

Tokens in `globals.css`: `data-theme="dark|light"` remaps `--bg --bg-2 --surface --fg --fg-2 --line --accent --accent-ink`. Accent `#75d6c4`. Space Grotesk (display), Inter (body), self-hosted. Fluid type scale, 4/8/12-column grid, 28px card radius, pill buttons.

## Ventures

StratoOne and Zobay are independent ventures and are presented as such, not as Fortune Techcorp modules.
