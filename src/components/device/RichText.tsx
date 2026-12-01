"use client";

import { Fragment, useState, type ReactNode } from "react";
import { emojiSrc, splitEmoji } from "@/lib/emoji";
import { useAppleDevice } from "@/lib/use-apple-device";
import { useDevice } from "./context";

function Emoji({ char, size }: { char: string; size: number | string }) {
  const { project } = useDevice();
  const appleDevice = useAppleDevice();
  const [missing, setMissing] = useState(false);
  const native = project.emoji === "system" || (project.emoji === "auto" && appleDevice);
  if (native || missing) {
    return <span style={typeof size === "number" ? { fontSize: size, lineHeight: 1.15 } : undefined}>{char}</span>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export
    <img
      src={emojiSrc(char)}
      alt={char}
      draggable={false}
      onError={() => setMissing(true)}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        maxWidth: "none",
        verticalAlign: typeof size === "number" ? "top" : "-0.24em",
        margin: typeof size === "number" ? 0 : "0 0.03em",
      }}
    />
  );
}

/** Plain text with emoji artwork swapped in. */
export function EmojiText({ text, size = "1.2em" }: { text: string; size?: number | string }) {
  return splitEmoji(text).map((piece, i) =>
    piece.emoji ? (
      <Emoji key={`${i}${piece.value}`} char={piece.value} size={size} />
    ) : (
      <Fragment key={i}>{piece.value}</Fragment>
    ),
  );
}

// ```mono```, *bold*, _italic_, ~strike~, links and @mentions, like the real thing.
const TOKEN =
  /```([\s\S]+?)```|(?<![\w*])\*(\S(?:[^*\n]*\S)?)\*(?![\w*])|(?<![\w_])_(\S(?:[^_\n]*\S)?)_(?![\w_])|(?<![\w~])~(\S(?:[^~\n]*\S)?)~(?![\w~])|((?:https?:\/\/|www\.)[^\s]+)|(?<!\S)(@[\p{L}\p{N}_]+)/gu;

export function RichText({ text, emojiSize }: { text: string; emojiSize?: string }) {
  const { palette } = useDevice();
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [full, mono, bold, italic, strike, url, mention] = match;
    const key = match.index;
    if (key > last) nodes.push(<EmojiText key={`t${last}`} text={text.slice(last, key)} size={emojiSize} />);
    if (mono) nodes.push(<span key={key} style={{ fontFamily: "ui-monospace, Consolas, monospace" }}>{mono}</span>);
    else if (bold) nodes.push(<span key={key} style={{ fontWeight: 700 }}><RichText text={bold} emojiSize={emojiSize} /></span>);
    else if (italic) nodes.push(<span key={key} style={{ fontStyle: "italic" }}><RichText text={italic} emojiSize={emojiSize} /></span>);
    else if (strike) nodes.push(<span key={key} style={{ textDecoration: "line-through" }}><RichText text={strike} emojiSize={emojiSize} /></span>);
    else if (url) nodes.push(<span key={key} style={{ color: palette.link, textDecoration: "underline" }}>{url}</span>);
    else if (mention) nodes.push(<span key={key} style={{ color: palette.link }}>{mention}</span>);
    last = key + full.length;
  }
  if (last < text.length) nodes.push(<EmojiText key={`t${last}`} text={text.slice(last)} size={emojiSize} />);
  return nodes;
}
