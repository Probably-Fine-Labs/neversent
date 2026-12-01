"use client";

import { useLayoutEffect, useEffect, useRef, useReducer, type ReactNode } from "react";
import { useDevice } from "./context";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Re-renders once web fonts arrive, since they change every measurement. */
function useFontTick() {
  const [, tick] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    const fonts = document.fonts;
    void fonts.ready.then(tick);
    fonts.addEventListener("loadingdone", tick);
    return () => fonts.removeEventListener("loadingdone", tick);
  }, []);
}

/**
 * Lays out message text the way the native apps do, which CSS alone can't:
 * the bubble shrinks to its longest wrapped line, and the time sits beside the
 * last line when there is room or drops onto its own short row when there isn't.
 */
export function FitText({
  children,
  meta,
  maxWidth,
}: {
  children: ReactNode;
  meta: ReactNode;
  maxWidth: number;
}) {
  const { metrics } = useDevice();
  const box = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const tail = useRef<HTMLDivElement>(null);
  useFontTick();

  useIsoLayoutEffect(() => {
    const boxEl = box.current;
    const textEl = body.current;
    const metaEl = tail.current;
    if (!boxEl || !textEl || !metaEl) return;

    textEl.style.minWidth = "0";
    textEl.style.width = `${maxWidth}px`;

    // The preview may be scaled with a CSS transform; convert back to device points.
    const frame = textEl.getBoundingClientRect();
    const scale = frame.width / maxWidth || 1;
    const range = document.createRange();
    range.selectNodeContents(textEl);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);

    const left = frame.left;
    let longest = 0;
    let bottom = -Infinity;
    for (const r of rects) {
      longest = Math.max(longest, (r.right - left) / scale);
      bottom = Math.max(bottom, r.bottom);
    }
    let lastLine = 0;
    for (const r of rects) {
      if (r.bottom > bottom - metrics.line * scale * 0.6) {
        lastLine = Math.max(lastLine, (r.right - left) / scale);
      }
    }

    const metaWidth = metaEl.getBoundingClientRect().width / scale;
    const rtl = getComputedStyle(textEl).direction === "rtl";
    if (rtl) {
      let start = Infinity;
      for (const r of rects) start = Math.min(start, r.left);
      longest = rects.length ? (frame.right - start) / scale : 0;
    }
    const beside = lastLine + metrics.metaGap + metaWidth;
    const fits = !rtl && beside <= maxWidth;

    // A hair of slack so export rounding can never re-wrap a line.
    const width = Math.min(maxWidth, Math.max(longest, fits ? beside : metaWidth) + 0.75);
    boxEl.style.minWidth = `${width}px`;
    boxEl.style.paddingBottom = fits ? "0px" : `${metrics.metaRow}px`;

    // Contribute no width of its own, then fill whatever the box ends up being.
    textEl.style.width = "0";
    textEl.style.minWidth = "100%";
  });

  return (
    <div ref={box} style={{ position: "relative", maxWidth }}>
      <div
        ref={body}
        dir="auto"
        style={{
          whiteSpace: "pre-line",
          overflowWrap: "anywhere",
          fontSize: metrics.size,
          lineHeight: `${metrics.line}px`,
        }}
      >
        {children}
      </div>
      <div
        ref={tail}
        style={{
          position: "absolute",
          right: 0,
          bottom: metrics.metaBottom,
          whiteSpace: "nowrap",
        }}
      >
        {meta}
      </div>
    </div>
  );
}
