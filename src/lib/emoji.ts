function buildPattern() {
  try {
    return new RegExp("\\p{RGI_Emoji}", "gv");
  } catch {
    // Older browsers without the v flag: covers flags, keycaps, skin tones and joined emoji.
    return /\p{RI}\p{RI}|[0-9#*]️?⃣|\p{Extended_Pictographic}(?:️|\p{EMod})?(?:‍\p{Extended_Pictographic}(?:️|\p{EMod})?)*/gu;
  }
}

const PATTERN = buildPattern();

export function emojiSrc(char: string) {
  const code = Array.from(char)
    .map((c) => c.codePointAt(0)!.toString(16).padStart(4, "0"))
    .filter((c) => c !== "fe0f")
    .join("-");
  return `/emoji/${code}.png`;
}

export type Piece = { emoji: boolean; value: string };

export function splitEmoji(text: string): Piece[] {
  const pieces: Piece[] = [];
  let last = 0;
  for (const match of text.matchAll(PATTERN)) {
    if (match.index > last) pieces.push({ emoji: false, value: text.slice(last, match.index) });
    pieces.push({ emoji: true, value: match[0] });
    last = match.index + match[0].length;
  }
  if (last < text.length) pieces.push({ emoji: false, value: text.slice(last) });
  return pieces;
}

/** Number of emoji when the text is nothing but 1 to 3 emoji, otherwise 0. */
export function jumboCount(text: string) {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 60) return 0;
  const pieces = splitEmoji(trimmed).filter((p) => p.emoji || p.value.trim());
  return pieces.every((p) => p.emoji) && pieces.length <= 3 ? pieces.length : 0;
}
