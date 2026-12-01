"use client";

import { createContext, useContext } from "react";
import type { Palette } from "@/lib/themes";
import type { Project } from "@/lib/types";
import type { Metrics } from "./metrics";

export interface DeviceContextValue {
  project: Project;
  palette: Palette;
  metrics: Metrics;
  times: Map<string, number>;
  clock: number;
}

export const DeviceContext = createContext<DeviceContextValue | null>(null);

export function useDevice() {
  const value = useContext(DeviceContext);
  if (!value) throw new Error("useDevice must be used inside <DeviceView>");
  return value;
}
