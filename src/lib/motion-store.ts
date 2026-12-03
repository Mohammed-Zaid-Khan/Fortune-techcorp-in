import { mq } from "@/lib/motion";

export type MotionTier = "full" | "lite" | "minimal" | "reduced";

/** Compute the tier from the current environment (client only). */
export function computeTier(): MotionTier {
  if (typeof window === "undefined") return "minimal";
  if (window.matchMedia(mq.reduce).matches) return "reduced";
  if (window.matchMedia(mq.fullDevice).matches) return "full";
  return window.matchMedia("(min-width: 768px)").matches ? "lite" : "minimal";
}

/** Mirror the tier onto <html> so CSS variants (full:/calm:/still:) follow. */
export function applyTier(tier: MotionTier) {
  const root = document.documentElement;
  root.setAttribute("data-motion", tier);
  root.classList.toggle("reduced", tier === "reduced");
}

const queries = [mq.reduce, mq.fullDevice, "(min-width: 768px)"];

/** useSyncExternalStore-compatible subscribe. */
export function subscribeTier(onChange: () => void) {
  const lists = queries.map((q) => window.matchMedia(q));
  const handler = () => {
    applyTier(computeTier());
    onChange();
  };
  lists.forEach((l) => l.addEventListener("change", handler));
  return () => lists.forEach((l) => l.removeEventListener("change", handler));
}

export const getTierSnapshot = computeTier;
export const getServerTierSnapshot = (): MotionTier => "minimal";
