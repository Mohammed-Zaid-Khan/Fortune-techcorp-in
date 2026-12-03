import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. Higher = slower. */
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
}

/**
 * Seamless CSS marquee (compositor-only transform - no JS, no scroll
 * listeners). Content is rendered twice; the duplicate is aria-hidden.
 * Reduced-motion users get a static, scrollable row.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  pauseOnHover = true,
  gap = "3rem",
  className,
}: MarqueeProps) {
  const style = {
    "--marquee-duration": `${speed}s`,
    "--marquee-gap": gap,
  } as CSSProperties;

  return (
    <div
      className={cn("marquee flex w-full overflow-hidden", className)}
      data-pause={pauseOnHover}
      style={style}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 ? true : undefined}
          className="marquee-track flex shrink-0 items-center justify-around gap-[var(--marquee-gap)] pr-[var(--marquee-gap)]"
          style={{ animationDirection: reverse ? "reverse" : "normal" }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
