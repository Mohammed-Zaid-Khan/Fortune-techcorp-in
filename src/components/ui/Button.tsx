import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { cn, isExternalHref } from "@/lib/utils";

type Variant = "solid" | "accent" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

const sizes: Record<Size, string> = {
  sm: "h-10 text-nav",
  md: "h-12 text-nav",
  lg: "h-14 text-[1rem]",
};
const pads: Record<Size, [string, string]> = {
  sm: ["pl-5 pr-1.5", "pl-5 pr-5"],
  md: ["pl-6 pr-2", "pl-6 pr-6"],
  lg: ["pl-8 pr-2.5", "pl-8 pr-8"],
};
const circle: Record<Size, string> = { sm: "size-7", md: "size-8", lg: "size-9" };

const variants: Record<Variant, { root: string; sweep: string; hoverText: string; dot: string }> = {
  solid: {
    root: "bg-fg text-bg",
    sweep: "bg-accent",
    hoverText: "group-hover:text-on-accent group-focus-visible:text-on-accent",
    dot: "bg-bg text-fg",
  },
  accent: {
    root: "bg-accent text-on-accent",
    sweep: "bg-fg",
    hoverText: "group-hover:text-bg group-focus-visible:text-bg",
    dot: "bg-on-accent text-accent",
  },
  outline: {
    root: "border border-fg/25 text-fg",
    sweep: "bg-fg",
    hoverText: "group-hover:text-bg group-focus-visible:text-bg",
    dot: "bg-fg text-bg group-hover:bg-bg group-hover:text-fg",
  },
};

/**
 * Pill button/link. Internal hrefs route through the page-transition
 * system; external hrefs open safely in a new tab. Hover: colour sweep
 * rises from below and the arrow glides out/in.
 */
export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "solid",
  size = "md",
  arrow = true,
  disabled,
  className,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const v = variants[variant];
  const classes = cn(
    "group relative inline-flex select-none items-center justify-center gap-3 overflow-hidden rounded-full font-medium whitespace-nowrap",
    "transition-colors duration-[var(--dur-button)] ease-out-expo",
    "disabled:pointer-events-none disabled:opacity-50",
    sizes[size],
    arrow ? pads[size][0] : pads[size][1],
    v.root,
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-y-[101%] rounded-[inherit] transition-transform duration-[var(--dur-button)] ease-out-expo",
          "group-hover:translate-y-0 group-focus-visible:translate-y-0",
          v.sweep,
        )}
      />
      <span className={cn("relative z-10 transition-colors duration-[var(--dur-button)]", v.hoverText)}>
        {children}
      </span>
      {arrow && (
        <span
          aria-hidden="true"
          className={cn(
            "relative z-10 grid place-items-center overflow-hidden rounded-full transition-colors duration-[var(--dur-button)]",
            circle[size],
            v.dot,
          )}
        >
          <ArrowUpRight className="size-4 transition-transform duration-[var(--dur-button)] ease-out-expo group-hover:translate-x-full group-hover:-translate-y-full" />
          <ArrowUpRight className="absolute size-4 -translate-x-full translate-y-full transition-transform duration-[var(--dur-button)] ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );

  if (href) {
    if (isExternalHref(href)) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
        >
          {inner}
          {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }
    return (
      <TransitionLink href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </TransitionLink>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
