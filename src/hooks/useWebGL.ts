"use client";

import { useSyncExternalStore } from "react";
import { hasWebGL } from "@/lib/webgl";

const subscribe = () => () => {};

/** WebGL support. Server snapshot is false, so the static fallback renders first. */
export function useWebGL(): boolean {
  return useSyncExternalStore(subscribe, hasWebGL, () => false);
}
