"use client";

import { useMemo, useSyncExternalStore, type Ref } from "react";
import { getPalette } from "@/lib/themes";
import { resolveClock, resolveTimes } from "@/lib/time";
import { DEVICE_SPEC, type Project } from "@/lib/types";
import { DeviceContext } from "./context";
import { getMetrics } from "./metrics";
import { AndroidShell, Disclaimer, IPadShell, IPhoneShell } from "./Shells";
import { WebShell } from "./WebShell";

const SHELLS = { iphone: IPhoneShell, android: AndroidShell, ipad: IPadShell, web: WebShell };

const noop = () => () => {};

/** Macs and iPhones have Apple's real font; everything else falls back to Inter. */
function useHasAppleFont() {
  return useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );
}

/**
 * Draws the screen at its real size in device points. Scale it from the outside
 * with a CSS transform; everything inside is inline-styled so the PNG export is exact.
 */
export function DeviceView({
  project,
  ref,
  onMaxScroll,
}: {
  project: Project;
  ref?: Ref<HTMLDivElement>;
  onMaxScroll?: (max: number) => void;
}) {
  const value = useMemo(() => {
    const times = resolveTimes(project.messages, project.timing);
    return {
      project,
      times,
      clock: resolveClock(project, times),
      palette: getPalette(project.device, project.theme, project.colors),
      metrics: getMetrics(project),
    };
  }, [project]);

  const hasAppleFont = useHasAppleFont();
  const appleDevice = project.device === "iphone" || project.device === "ipad";
  const spec = DEVICE_SPEC[project.device];
  const Shell = SHELLS[project.device];

  return (
    <DeviceContext value={value}>
      <div
        ref={ref}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: spec.width,
          height: project.fullLength ? "auto" : spec.height,
          minHeight: spec.height,
          overflow: "hidden",
          background: value.palette.chatBg,
          color: value.palette.text,
          fontFamily: value.metrics.font,
          fontSize: 16,
          lineHeight: 1.3,
          // Inter runs about 6% wider than Apple's font; tightening it keeps line breaks realistic.
          letterSpacing: appleDevice && !hasAppleFont ? -0.45 : 0,
          textAlign: "left",
          // Unhinted glyph widths, so text wraps identically at any zoom and in the export.
          textRendering: "geometricPrecision",
          WebkitFontSmoothing: "antialiased",
          userSelect: "none",
        }}
      >
        {/* Remount per device so nothing measured for one layout leaks into another. */}
        <Shell key={project.device} onMaxScroll={onMaxScroll} />
        <Disclaimer />
      </div>
    </DeviceContext>
  );
}
