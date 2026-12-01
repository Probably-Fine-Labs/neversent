"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * True on Macs, iPhones and iPads (which report themselves as Macs).
 * These already have Apple's font and emoji built in, so we never need to ship either.
 */
export function useAppleDevice() {
  return useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform),
    () => false,
  );
}
