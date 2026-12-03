import type { ReactNode } from "react";
import type { ArtDirection } from "@/data/types";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { cn } from "@/lib/utils";

export interface ArtTone {
  a: string; // gradient start (dark)
  b: string; // gradient end
  line: string; // stroke colour
  hi: string; // highlight node colour
}

/**
 * Default tones per art direction. Each direction has its own palette so
 * placeholder visuals never collapse into one repeated gradient.
 */
export const tones: Record<ArtDirection, ArtTone> = {
  structure: { a: "#1e1a17", b: "#2f2924", line: "#fff500", hi: "#faf9f5" },
  blueprint: { a: "#0d3b5c", b: "#168bcb", line: "#c8e9fa", hi: "#ffffff" },
  signal: { a: "#2b190a", b: "#c26312", line: "#ffd9b3", hi: "#f28c28" },
  horizon: { a: "#f7f5ee", b: "#e9e5d8", line: "#1e1a17", hi: "#f28c28" },
  wireframe: { a: "#1e1a17", b: "#322c27", line: "#b8b2aa", hi: "#fff500" },
  lattice: { a: "#1a2a14", b: "#3d6b23", line: "#72c943", hi: "#faf9f5" },
  mesh: { a: "#261b29", b: "#5d3b66", line: "#d9b8e3", hi: "#9860a8" },
  orbit: { a: "#102838", b: "#168bcb", line: "#a8dcf5", hi: "#fff500" },
  strata: { a: "#1e1a17", b: "#38322c", line: "#e5dfd5", hi: "#f28c28" },
  ribbon: { a: "#2a1a10", b: "#a45314", line: "#ffd6b0", hi: "#fff500" },
};

const W = 1200;
const H = 800;
const r1 = (n: number) => Math.round(n * 10) / 10;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

type Pt = readonly [number, number];
const ring = (cx: number, cy: number, r: number, n: number, rot: number, squash = 0.8): Pt[] =>
  range(n).map((i) => {
    const t = rot + (i / n) * Math.PI * 2;
    return [r1(cx + Math.cos(t) * r), r1(cy + Math.sin(t) * r * squash)] as const;
  });

function Dots({ pts, fill, r = 3.4 }: { pts: Pt[]; fill: string; r?: number }) {
  return (
    <g fill={fill}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </g>
  );
}

function Links({ pairs, stroke, w = 1, o = 0.5 }: { pairs: [Pt, Pt][]; stroke: string; w?: number; o?: number }) {
  return (
    <g stroke={stroke} strokeWidth={w} opacity={o}>
      {pairs.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
      ))}
    </g>
  );
}

const arts: Record<ArtDirection, (t: ArtTone) => ReactNode> = {
  /** Brand signature: nested rings of nodes joined into a connected structure. */
  structure: (t) => {
    const o = ring(760, 400, 330, 9, 0.2);
    const m = ring(760, 400, 205, 6, 0.55);
    const i = ring(760, 400, 95, 4, 0.9);
    const pairs: [Pt, Pt][] = [
      ...o.map((p, k) => [p, m[k % 6]] as [Pt, Pt]),
      ...o.map((p, k) => [p, o[(k + 1) % 9]] as [Pt, Pt]),
      ...m.map((p, k) => [p, i[k % 4]] as [Pt, Pt]),
      ...m.map((p, k) => [p, m[(k + 2) % 6]] as [Pt, Pt]),
      ...i.map((p) => [p, [760, 400]] as [Pt, Pt]),
    ];
    return (
      <>
        <Links pairs={pairs} stroke={t.line} o={0.45} />
        <Dots pts={[...o, ...m, ...i]} fill={t.line} />
        <circle cx={760} cy={400} r={9} fill={t.hi} />
        <circle cx={760} cy={400} r={34} fill="none" stroke={t.hi} opacity={0.3} />
      </>
    );
  },
  /** Structured plan: strict grid with modular blocks. */
  blueprint: (t) => (
    <>
      <g stroke={t.line} strokeWidth={0.8} opacity={0.25}>
        {range(21).map((k) => (
          <line key={`v${k}`} x1={k * 60} y1={0} x2={k * 60} y2={H} />
        ))}
        {range(14).map((k) => (
          <line key={`h${k}`} x1={0} y1={k * 60} x2={W} y2={k * 60} />
        ))}
      </g>
      <g fill="none" stroke={t.line} strokeWidth={1.4} opacity={0.85}>
        <rect x={120} y={120} width={360} height={240} />
        <rect x={540} y={120} width={240} height={240} />
        <rect x={840} y={120} width={240} height={120} />
        <rect x={840} y={300} width={240} height={180} />
        <rect x={120} y={420} width={240} height={240} />
        <rect x={420} y={420} width={360} height={120} />
        <rect x={420} y={600} width={660} height={60} />
      </g>
      <g fill={t.hi}>
        {[[120, 120], [540, 120], [840, 120], [840, 300], [120, 420], [420, 420], [420, 600]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 4} y={y - 4} width={8} height={8} />
        ))}
      </g>
    </>
  ),
  /** Flowing wave bundle: voice and intelligent systems. */
  signal: (t) => (
    <g fill="none" stroke={t.line}>
      {range(16).map((k) => {
        const amp = 30 + Math.sin(k * 0.7) * 26 + k * 5;
        const pts = range(61).map((s) => {
          const x = (s / 60) * W;
          const y = 400 + (k - 8) * 22 + Math.sin(s * 0.22 + k * 0.45) * amp * Math.sin((s / 60) * Math.PI);
          return `${r1(x)},${r1(y)}`;
        });
        return <polyline key={k} points={pts.join(" ")} strokeWidth={k === 8 ? 2.4 : 1} opacity={k === 8 ? 1 : 0.18 + (k / 16) * 0.5} stroke={k === 8 ? t.hi : t.line} />;
      })}
    </g>
  ),
  /** Open, future-facing: arcs rising over a horizon line. */
  horizon: (t) => (
    <>
      <g fill="none" stroke={t.line} opacity={0.5}>
        {range(9).map((k) => (
          <circle key={k} cx={600} cy={640} r={90 + k * 70} strokeWidth={k === 0 ? 1.6 : 0.9} opacity={1 - k * 0.09} />
        ))}
      </g>
      <line x1={0} y1={640} x2={W} y2={640} stroke={t.line} strokeWidth={1.2} opacity={0.7} />
      <circle cx={600} cy={640} r={10} fill={t.hi} />
    </>
  ),
  /** Technical wireframe: receding floor grid and a wireframe cube. */
  wireframe: (t) => (
    <>
      <g stroke={t.line} strokeWidth={0.9} opacity={0.4}>
        {range(25).map((k) => (
          <line key={`f${k}`} x1={600 + (k - 12) * 18} y1={330} x2={600 + (k - 12) * 140} y2={H} />
        ))}
        {range(10).map((k) => {
          const y = 330 + (k * k * 5.2 + k * 8);
          return <line key={`g${k}`} x1={0} y1={r1(y)} x2={W} y2={r1(y)} />;
        })}
      </g>
      <g fill="none" stroke={t.hi} strokeWidth={1.6}>
        <path d="M470 150h180v180H470z" />
        <path d="M530 110h180v180H530z" />
        <path d="M470 150l60-40M650 150l60-40M470 330l60-40M650 330l60-40" />
      </g>
    </>
  ),
  /** Diagonal lattice with selected nodes. */
  lattice: (t) => (
    <>
      <g stroke={t.line} strokeWidth={0.9} opacity={0.35}>
        {range(26).map((k) => (
          <line key={`a${k}`} x1={k * 80 - 400} y1={0} x2={k * 80 + 400} y2={H} />
        ))}
        {range(26).map((k) => (
          <line key={`b${k}`} x1={k * 80 + 400} y1={0} x2={k * 80 - 400} y2={H} />
        ))}
      </g>
      <Dots
        fill={t.hi}
        r={4.5}
        pts={range(40).map((k) => [r1(((k * 163) % 1100) + 50), r1(((k * 97) % 700) + 50)] as Pt)}
      />
    </>
  ),
  /** Soft mesh: colour blobs over a fine dot grid. */
  mesh: (t) => (
    <>
      <defs>
        <radialGradient id="mesh-a" cx="30%" cy="30%" r="50%">
          <stop offset="0" stopColor={t.line} stopOpacity={0.55} />
          <stop offset="1" stopColor={t.line} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="mesh-b" cx="75%" cy="70%" r="45%">
          <stop offset="0" stopColor={t.hi} stopOpacity={0.25} />
          <stop offset="1" stopColor={t.hi} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#mesh-a)" />
      <rect width={W} height={H} fill="url(#mesh-b)" />
      <g fill={t.line} opacity={0.5}>
        {range(20).flatMap((x) =>
          range(13).map((y) => <circle key={`${x}-${y}`} cx={x * 60 + 30} cy={y * 60 + 30} r={1.5} />),
        )}
      </g>
    </>
  ),
  /** Concentric tilted orbits with nodes. */
  orbit: (t) => (
    <>
      <g fill="none" stroke={t.line} opacity={0.55}>
        {range(6).map((k) => (
          <ellipse key={k} cx={600} cy={400} rx={110 + k * 85} ry={60 + k * 46} transform={`rotate(${-18 + k * 6} 600 400)`} strokeWidth={k === 2 ? 1.6 : 0.9} />
        ))}
      </g>
      <Dots
        fill={t.hi}
        r={6}
        pts={range(6).map((k) => {
          const a = k * 1.1 + 0.4;
          const rx = 110 + k * 85;
          const ry = 60 + k * 46;
          const rot = ((-18 + k * 6) * Math.PI) / 180;
          const x = rx * Math.cos(a);
          const y = ry * Math.sin(a);
          return [r1(600 + x * Math.cos(rot) - y * Math.sin(rot)), r1(400 + x * Math.sin(rot) + y * Math.cos(rot))] as Pt;
        })}
      />
      <circle cx={600} cy={400} r={14} fill={t.hi} />
    </>
  ),
  /** Layered strata: offset horizontal bands. */
  strata: (t) => (
    <g fill="none" stroke={t.line}>
      {range(11).map((k) => (
        <rect key={k} x={60 + ((k * 73) % 220)} y={60 + k * 62} width={420 + ((k * 131) % 560)} height={42} rx={21} strokeWidth={k === 5 ? 2 : 1} opacity={k === 5 ? 1 : 0.5} stroke={k === 5 ? t.hi : t.line} />
      ))}
    </g>
  ),
  /** Flowing ribbons. */
  ribbon: (t) => (
    <g fill="none" stroke={t.line}>
      {range(14).map((k) => (
        <path
          key={k}
          d={`M -50 ${150 + k * 38} C 300 ${-40 + k * 30}, 600 ${820 - k * 34}, 1250 ${280 + k * 32}`}
          strokeWidth={k === 6 ? 2.2 : 1}
          opacity={k === 6 ? 1 : 0.22 + (k / 14) * 0.45}
          stroke={k === 6 ? t.hi : t.line}
        />
      ))}
    </g>
  ),
};

interface ArtPlaceholderProps {
  art: ArtDirection;
  alt: string;
  tone?: ArtTone;
  /** Show the "placeholder visual" tag (dev builds only). */
  tagged?: boolean;
  className?: string;
}

/**
 * Procedural placeholder artwork in the brand motif. It stands in for real
 * photography / renders / screenshots, is clearly tagged in dev builds, and
 * is replaced by setting `src` on the Media entry.
 */
export function ArtPlaceholder({ art, alt, tone, tagged, className }: ArtPlaceholderProps) {
  const t = tone ?? tones[art];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${t.a} 0%, ${t.b} 100%)` }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 size-full"
      >
        {arts[art](t)}
      </svg>
      {tagged && SHOW_PLACEHOLDERS && (
        <span className="label absolute bottom-3 left-4 rounded-full border border-dashed border-white/50 px-2.5 py-1 text-white/70">
          Placeholder visual
        </span>
      )}
    </div>
  );
}
