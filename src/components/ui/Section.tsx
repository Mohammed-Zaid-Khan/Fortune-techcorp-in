import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  /** Re-maps every colour token inside; the header follows this as you scroll. */
  theme?: "dark" | "light";
  id?: string;
  as?: ElementType;
  /** Apply the standard vertical rhythm. */
  padded?: boolean;
  className?: string;
  "aria-labelledby"?: string;
}

/**
 * Page section. `data-section` + `data-theme` is what the header reads to
 * switch between dark and light while scrolling, so every top-level block
 * on a page should be a <Section>.
 */
export function Section({
  children,
  theme = "light",
  id,
  as: Tag = "section",
  padded = true,
  className,
  ...rest
}: SectionProps) {
  return (
    <Tag
      id={id}
      data-section
      data-theme={theme}
      className={cn("relative", padded && "section-y", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
