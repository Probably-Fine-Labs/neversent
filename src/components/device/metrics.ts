import type { Project } from "@/lib/types";

/** Every size the chat needs, in device points. Measured from the reference screenshots. */
export interface Metrics {
  font: string;
  size: number;
  line: number;
  metaSize: number;
  /** Extra height when the time doesn't fit beside the last line. */
  metaRow: number;
  metaGap: number;
  metaBottom: number;
  tickWidth: number;
  padX: number;
  padY: number;
  radius: number;
  /** Space between the screen edge and a bubble. */
  edge: number;
  /** Set when the right edge differs from the left. */
  edgeRight?: number;
  tail: "top" | "bottom";
  maxWidth: number;
  gap: number;
  groupGap: number;
  quoteInset: number;
  quoteRadius: number;
  quoteSize: number;
  quoteLine: number;
  quotePadX: number;
  quotePadY: number;
  quoteNameSize: number;
  mediaInset: number;
  mediaWidth: number;
  mediaMaxHeight: number;
  sticker: number;
  voiceWidth: number;
  emoji: string;
  chipSize: number;
  chipRadius: number;
  chipPad: string;
}

const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-inter), var(--font-malayalam), "Nirmala UI", sans-serif';
const ANDROID_FONT = 'var(--font-roboto), var(--font-malayalam), "Nirmala UI", sans-serif';

const apple: Metrics = {
  font: APPLE_FONT,
  size: 17,
  line: 24,
  metaSize: 12,
  metaRow: 13,
  metaGap: 13,
  metaBottom: -6,
  tickWidth: 15.5,
  padX: 12,
  padY: 9,
  radius: 20,
  edge: 16.5,
  tail: "bottom",
  maxWidth: 289,
  gap: 4.5,
  groupGap: 13.5,
  quoteInset: 3.5,
  quoteRadius: 16.5,
  quoteSize: 14,
  quoteLine: 20,
  quotePadX: 15.5,
  quotePadY: 12,
  quoteNameSize: 15,
  mediaInset: 0,
  mediaWidth: 289,
  mediaMaxHeight: 352,
  sticker: 131,
  voiceWidth: 289,
  emoji: "1.2em",
  chipSize: 13.5,
  chipRadius: 8,
  chipPad: "2px 21px",
};

const android: Metrics = {
  font: ANDROID_FONT,
  size: 16,
  line: 19,
  metaSize: 12,
  metaRow: 17,
  metaGap: 9,
  metaBottom: -1.5,
  tickWidth: 16,
  padX: 10,
  padY: 6.5,
  radius: 11,
  edge: 17,
  tail: "top",
  maxWidth: 318,
  gap: 2.7,
  groupGap: 10.5,
  quoteInset: 3.5,
  quoteRadius: 8,
  quoteSize: 14,
  quoteLine: 17,
  quotePadX: 12,
  quotePadY: 5,
  quoteNameSize: 14,
  mediaInset: 3.5,
  mediaWidth: 280,
  mediaMaxHeight: 330,
  sticker: 140,
  voiceWidth: 290,
  emoji: "1.38em",
  chipSize: 13,
  chipRadius: 17,
  chipPad: "8px 20px",
};

// WhatsApp Web uses Roboto. Sizes are CSS pixels (the samples were captured at 1.375x).
const web: Metrics = {
  ...android,
  size: 14.2,
  line: 20,
  metaRow: 14,
  metaGap: 4.5,
  metaBottom: -4,
  padX: 9,
  padY: 7,
  radius: 8,
  edge: 61,
  edgeRight: 66,
  maxWidth: 539,
  gap: 2,
  groupGap: 12,
  quoteInset: 3,
  quoteRadius: 6,
  quoteSize: 13.2,
  quoteLine: 20,
  quotePadX: 12.3,
  quotePadY: 6.4,
  quoteNameSize: 13,
  mediaInset: 3,
  mediaWidth: 330,
  mediaMaxHeight: 400,
  sticker: 190,
  voiceWidth: 330,
  emoji: "1.35em",
  chipSize: 12,
  chipRadius: 7.5,
  chipPad: "3.5px 12px",
};

export function getMetrics(project: Project): Metrics {
  const base: Metrics =
    project.device === "iphone"
      ? apple
      : project.device === "ipad"
        ? {
            ...apple,
            maxWidth: project.sidebar ? 337 : 491,
            mediaWidth: project.sidebar ? 320 : 401,
            mediaMaxHeight: 401,
            sticker: 138,
          }
        : project.device === "android"
          ? android
          : web;
  const s = project.textScale;
  if (s === 1) return base;
  return {
    ...base,
    size: base.size * s,
    line: base.line * s,
    quoteSize: base.quoteSize * s,
    quoteLine: base.quoteLine * s,
    quoteNameSize: base.quoteNameSize * s,
  };
}
