# Fortune Techcorp website (preview build)

Next.js 16 (App Router) + TypeScript + Tailwind v4 + GSAP (ScrollTrigger, SplitText) + Lenis. React Three Fiber powers the hero structure only.

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev                      # http://localhost:3000
# or a production preview
npm run build && npm start       # http://localhost:3000
npm run lint && npx tsc --noEmit
```

## What this build contains

All pages from the architecture: Home (11 sections + footer), About, Services (8 detail pages), Ventures (StratoOne, Zobay), Work (filter + 6 case studies), Industries (6), Insights (search + category filter, 6 articles), Contact (validated form), 404, and `/design-system` (internal reference).

**This is a preview with sample content.** Real and sample items:

| Real | Sample (invented, tagged "Placeholder"/"Sample" on screen) |
| --- | --- |
| Fortune Techcorp logo (`public/brand/logo-*.png`), Fortune Group link | Projects and case studies, clients, testimonials, team, articles and dates, statistics (12+, 150+, 8), contact details, social links, venture URLs, technology lists, three industries' copy |
| | Dashboard images in `public/media` (generated, invented data) and StratoOne/Zobay logos and colours |

## Replacing sample content

All content is typed data in `src/data/`. Edit the file, replace the values, and set `status: "verified"` (or `"draft"`); the on-screen tag disappears for that entry.

| Replace | File |
| --- | --- |
| Contact details, social links, Fortune Group link, nav | `src/data/site.ts` |
| StratoOne/Zobay copy, brand colours, URLs, logos, screenshots | `src/data/ventures.ts`, `public/brand`, `public/media` |
| Projects and case studies (cover and screenshots are `/media/*.webp`) | `src/data/work.ts` |
| Services, technologies, process | `src/data/services.ts` |
| Industries | `src/data/industries.ts` (`supported: false` hides one) |
| Articles | `src/data/insights.ts` |
| Statistics | `src/data/impact.ts` |
| Clients, testimonials | `src/data/partners.ts` |
| Team (shown on About) | `src/data/team.ts` |
| Logo | `public/brand/logo-lockup.png`, `logo-mark.png`, `src/app/icon.png`; component `src/components/brand/Logo.tsx` |

Images: drop files in `public/media`, then set `src` on the `Media` object. Without `src` an item falls back to procedural art.

## Environment (`.env.example`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `true` | `false` hides all `placeholder`-status content and tags. Use for launch once real content is in. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | off | `true` allows search indexing (`robots.txt`). |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | `/api/contact` | Where the form POSTs JSON. |

The built-in `/api/contact` route (`src/app/api/contact/route.ts`) only validates and logs to the server console; it sends no email. The success message says so while it is in use. Point the env var at a real service, or edit the route, before launch.

Before launch: set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`, replace data, enable indexing.

See `ARCHITECTURE.md` (structure, data model) and `MOTION.md` (motion tiers, scroll, transitions).
# Fortune-Techcorp-Website-by-Gowtham-K
# Fortune-Techcorp-Website-by-Gowtham-K
