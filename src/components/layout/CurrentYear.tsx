"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Copyright year. Server snapshot is the build year; the client corrects it. */
export function CurrentYear({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
  return <>{year}</>;
}
