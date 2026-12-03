import { SHOW_PLACEHOLDERS } from "@/lib/config";
import type { ContentStatus } from "@/data/types";

/**
 * Visible marker for content that still needs real input. Renders only
 * for `placeholder` status, and never in production builds that set
 * NEXT_PUBLIC_SHOW_PLACEHOLDERS=false.
 */
export function PlaceholderTag({
  status,
  children = "Placeholder",
}: {
  status: ContentStatus;
  children?: string;
}) {
  if (!SHOW_PLACEHOLDERS || status !== "placeholder") return null;
  return <span className="ph-tag">{children}</span>;
}
