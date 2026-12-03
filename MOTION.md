# Motion system

## Tiers

`<html data-motion>` is set by an inline script before first paint and kept in sync by `lib/motion-store.ts`.

| Tier | When | Gets |
| --- | --- | --- |
| `full` | desktop >= 1024px, hover, fine pointer, no reduced-motion | Lenis, pinned scrubs, custom cursor, R3F hero, page-transition strips |
| `lite` | >= 768px | reveals, parallax, no pins |
| `minimal` | phones | simple reveals, swipe rows, static NodeField hero |
| `reduced` | prefers-reduced-motion | no movement; content visible immediately |

Tailwind variants: `full:`, `calm:` (not full), `still:` (reduced), `flat:` (minimal + reduced).

## Tokens

All in `lib/motion.ts`: durations, eases (`out-expo` default), stagger values, parallax depths and the `mq` media queries used with `gsap.matchMedia`.

## Behaviours

- Hero: pinned scrub on `full`; wireframe lines emerge via animated draw range; pointer parallax.
- Reveals: SplitText mask lines/words/chars (`TextReveal`), `FadeUp`, `ImageReveal` (clip, scale, expand).
- Parallax: `ParallaxLayer`, `ParallaxMedia`.
- Pinned: horizontal ventures rail (pin + drag), `StickyStack` capabilities.
- Section-to-section: sheet overlap into Impact, converge lines, theme-aware header.
- Page transitions: five vertical strips cover, `router.push`, reveal on pathname change; 6s failsafe. Use `TransitionLink`.
- Lenis runs only on `full`, driven by `gsap.ticker`, feeding `ScrollTrigger.update`.

## Failsafes

CSS fallback shows any `[data-reveal]` after 3.5s if JS fails. Everything is created inside `useGSAP` / `matchMedia` so it reverts on route change.

## Not yet built

Fuller storyboard section transitions beyond the above, and a horizontal technology showcase on Services (no verified technologies exist yet).
