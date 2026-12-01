import { domToCanvas } from "modern-screenshot";
import { DEVICE_SPEC, type Device } from "./types";

/** Browsers silently fail on very tall canvases, so long chats drop resolution instead. */
const MAX_SIDE = 16000;
const fontCache = new Map<string, Promise<string>>();

function toDataUrl(url: string) {
  let cached = fontCache.get(url);
  if (!cached) {
    cached = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Font request failed (${res.status})`);
        return res.blob();
      })
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          }),
      );
    cached.catch(() => fontCache.delete(url));
    fontCache.set(url, cached);
  }
  return cached;
}

function coversText(range: string, codes: Set<number>) {
  if (!range) return true;
  const spans = range.split(",").map((part) => {
    const [from, to] = part.trim().replace(/^u\+/i, "").split("-");
    return [parseInt(from.replace(/\?/g, "0"), 16), parseInt((to ?? from).replace(/\?/g, "f"), 16)];
  });
  for (const code of codes) if (spans.some(([from, to]) => code >= from && code <= to)) return true;
  return false;
}

/** Inlines only the font files this screenshot really uses, not every subset on the page. */
async function collectFonts(node: HTMLElement) {
  const families = getComputedStyle(node).fontFamily.toLowerCase();
  const codes = new Set(Array.from(node.textContent ?? "", (c) => c.codePointAt(0)!));
  const jobs: Promise<string>[] = [];

  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // Cross-origin stylesheet, e.g. from a browser extension.
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule)) continue;
      const family = rule.style.getPropertyValue("font-family").replace(/["']/g, "").toLowerCase();
      const source = /url\(["']?([^"')]+)["']?\)/.exec(rule.style.getPropertyValue("src"))?.[1];
      if (!source || !families.includes(family)) continue;
      if (!coversText(rule.style.getPropertyValue("unicode-range"), codes)) continue;
      const url = new URL(source, sheet.href ?? document.baseURI).href;
      jobs.push(
        toDataUrl(url)
          .then((data) => rule.cssText.replace(source, data))
          .catch(() => ""),
      );
    }
  }
  return (await Promise.all(jobs)).join("\n");
}

export async function renderPng(node: HTMLElement, device: Device): Promise<Blob> {
  const spec = DEVICE_SPEC[device];
  await document.fonts.ready;

  // offsetHeight ignores the preview's CSS scale, so this is the true size in points.
  const height = node.offsetHeight;
  const scale = Math.min(spec.outWidth / spec.width, MAX_SIDE / height);
  const canvas = await domToCanvas(node, {
    width: spec.width,
    height,
    scale,
    font: { cssText: await collectFonts(node) },
  });

  // Land on the phone's exact resolution when capturing a single screen.
  const exact = height === spec.height;
  let output = canvas;
  if (exact && (canvas.width !== spec.outWidth || canvas.height !== spec.outHeight)) {
    output = document.createElement("canvas");
    output.width = spec.outWidth;
    output.height = spec.outHeight;
    const context = output.getContext("2d");
    if (!context) throw new Error("This browser could not create the image.");
    context.imageSmoothingQuality = "high";
    context.drawImage(canvas, 0, 0, output.width, output.height);
  }

  return new Promise((resolve, reject) => {
    output.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("This browser could not create the image."))),
      "image/png",
    );
  });
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
