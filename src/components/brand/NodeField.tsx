import { cn } from "@/lib/utils";

/** Deterministic PRNG so server and client render identical markup. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface NodeFieldProps {
  className?: string;
  /** Number of nodes. */
  count?: number;
  seed?: number;
  /** Each node links to its N nearest neighbours. */
  links?: number;
}

/**
 * Static rendering of the signature motif: nodes joined by fine lines.
 * Stroke/fill use currentColor, so tint it with a text colour utility
 * (e.g. text-fg/20). Purely decorative.
 */
export function NodeField({ className, count = 26, seed = 11, links = 2 }: NodeFieldProps) {
  const W = 1200;
  const H = 800;
  const rand = mulberry32(seed);
  const pts = Array.from({ length: count }, () => ({
    x: Math.round(rand() * W),
    y: Math.round(rand() * H),
    r: rand() > 0.82 ? 3.2 : 2,
  }));

  const edges = new Set<string>();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, links)
      .forEach(({ j }) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <g stroke="currentColor" strokeWidth="0.8" fill="none">
        {[...edges].map((e) => {
          const [a, b] = e.split("-").map(Number);
          return <line key={e} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} />;
        })}
      </g>
      <g fill="currentColor">
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} />
        ))}
      </g>
    </svg>
  );
}
