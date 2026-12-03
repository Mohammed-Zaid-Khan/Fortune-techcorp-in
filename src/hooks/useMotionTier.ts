"use client";

import { useSyncExternalStore } from "react";
import {
  getServerTierSnapshot,
  getTierSnapshot,
  subscribeTier,
  type MotionTier,
} from "@/lib/motion-store";

/** Current motion tier. Server snapshot is "minimal" (CSS handles layout). */
export function useMotionTier(): MotionTier {
  return useSyncExternalStore(subscribeTier, getTierSnapshot, getServerTierSnapshot);
}
