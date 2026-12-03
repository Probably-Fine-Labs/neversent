"use client";

import { useLayoutEffect, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { jumboCount } from "@/lib/emoji";
import { nameColor, selfColor } from "@/lib/themes";
import { formatTime } from "@/lib/time";
import { CENTERED, chatIdentity, findMember, type Message } from "@/lib/types";
import { useAppleDevice } from "@/lib/use-apple-device";
import { Avatar } from "./Avatar";
import { useDevice } from "./context";
import { FitText } from "./FitText";
import {
  AddPersonIcon,
  BlockIcon,
  CallIcon,
  DoubleArrow,
  ForwardedIcon,
  ImageIcon,
  InfoIcon,
  MicIcon,
  PlayIcon,
  ShareArrow,
  StarFilled,
  StickerIcon,
  TickIcon,
  VideoIcon,
  ViewOnceIcon,
} from "./icons";
import { EmojiText, RichText } from "./RichText";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const REACTION_SPACE = 20;
const GROUP_AVATAR = 28;

interface RowProps {
  message: Message;
  mine: boolean;
  first: boolean;
  last: boolean;
}

/* ---------- shared pieces ---------- */

function Meta({ message, mine, onMedia = false }: { message: Message; mine: boolean; onMedia?: boolean }) {
  const { project, palette, metrics, times } = useDevice();
  const color = onMedia ? "#ffffff" : mine ? palette.outMeta : palette.inMeta;
  const showTick = mine && message.type !== "call" && message.type !== "deleted";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 3.5,
        color,
        fontSize: metrics.metaSize,
        lineHeight: "16px",
        letterSpacing: metrics.tail === "bottom" ? 0.3 : 0,
        textShadow: onMedia ? "0 0 3px rgba(0,0,0,.5)" : undefined,
      }}
    >
      {message.starred && <StarFilled size={metrics.metaSize - 1} color={color} />}
      {message.edited && <span>Edited</span>}
      <span>{formatTime(times.get(message.id) ?? 0, project.hour12)}</span>
      {showTick && (
        <span style={{ marginTop: metrics.tail === "bottom" ? -2 : 0 }}>
          <TickIcon
            status={message.status}
            color={onMedia ? "#53bdeb" : palette.tick}
            muted={color}
            width={metrics.tickWidth}
          />
        </span>
      )}
    </span>
  );
}

function Tail({ mine, color }: { mine: boolean; color: string }) {
  const { metrics, project } = useDevice();
  const bottom = metrics.tail === "bottom";
  const flip: CSSProperties = mine ? {} : { transform: "scaleX(-1)" };
  if (bottom) {
    return (
      <svg
        width={22}
        height={22}
        viewBox="0 0 22 22"
        style={{ position: "absolute", bottom: 0, [mine ? "right" : "left"]: -7, ...flip }}
        aria-hidden
      >
        <path d="M15 2v7c0 6 2 10.500 6.200 13-5 .4-9.700-1-13.200-4.200L3 13 8 2z" fill={color} />
      </svg>
    );
  }
  const w = project.device === "web" ? 8 : 7.5;
  const h = project.device === "web" ? 13 : 10;
  return (
    <svg
      width={w + 1}
      height={h}
      viewBox={`0 0 ${w + 1} ${h}`}
      style={{ position: "absolute", top: 0, [mine ? "right" : "left"]: -w, ...flip }}
      aria-hidden
    >
      <path d={`M0 0h${w - 0.8}c1 0 1.400 1 .700 1.700L1 ${h}H0z`} fill={color} />
    </svg>
  );
}

const REPLY_LABEL = { photo: "Photo", voice: "Voice message", sticker: "Sticker", video: "Video", text: "" };

function Quote({ message, mine }: { message: Message; mine: boolean }) {
  const { project, palette, metrics } = useDevice();
  const reply = message.reply;
  if (!reply) return null;
  const self = reply.author === "me";
  const author = findMember(project, reply.author);
  const color = self ? selfColor(project.device, project.theme) : nameColor(project.theme, author.color);
  const muted = mine ? palette.outMeta : palette.inMeta;
  const iconSize = metrics.quoteSize + 1;
  const icon = {
    text: null,
    photo: <ImageIcon size={iconSize} color={muted} />,
    voice: <MicIcon size={iconSize} color={muted} />,
    sticker: <StickerIcon size={iconSize} color={muted} />,
    video: <VideoIcon size={iconSize} color={muted} />,
  }[reply.kind];
  const barWidth = 4;

  return (
    <div style={{ padding: `${metrics.quoteInset}px ${metrics.quoteInset}px 0` }}>
      <div
        style={{
          position: "relative",
          display: "flex",
          overflow: "hidden",
          borderRadius: metrics.quoteRadius,
          background: palette.quoteShade,
          color: muted,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: barWidth, background: color }} />
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: `${metrics.quotePadY}px ${metrics.quotePadX}px ${metrics.quotePadY}px ${metrics.quotePadX}px`,
          }}
        >
          <div
            style={{
              color,
              fontSize: metrics.quoteNameSize,
              lineHeight: `${metrics.quoteLine}px`,
              fontWeight: metrics.tail === "top" ? 500 : 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              marginBottom: metrics.tail === "bottom" ? 3 : project.device === "web" ? 0 : 1,
            }}
          >
            {self ? "You" : <EmojiText text={author.name} />}
          </div>
          <div
            dir="auto"
            style={{
              fontSize: metrics.quoteSize,
              lineHeight: `${metrics.quoteLine}px`,
              maxHeight: metrics.quoteLine * 3,
              overflow: "hidden",
              overflowWrap: "anywhere",
              display: icon ? "flex" : "block",
              alignItems: "center",
              gap: 4,
            }}
          >
            {icon}
            <span>
              <EmojiText text={reply.text || REPLY_LABEL[reply.kind]} />
            </span>
          </div>
        </div>
        {reply.thumb && (
          // eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export
          <img
            src={reply.thumb}
            alt=""
            style={{ width: 54, minHeight: 54, maxWidth: "none", objectFit: "cover", flexShrink: 0, alignSelf: "stretch" }}
          />
        )}
      </div>
    </div>
  );
}

function SenderName({ message }: { message: Message }) {
  const { project, metrics } = useDevice();
  const member = findMember(project, message.from);
  return (
    <div
      style={{
        color: nameColor(project.theme, member.color),
        fontSize: metrics.size - 2,
        lineHeight: "20px",
        fontWeight: project.device === "android" ? 500 : 600,
        padding: `${metrics.padY - 2}px ${metrics.padX}px 0`,
        whiteSpace: "nowrap",
      }}
    >
      <EmojiText text={member.name} />
    </div>
  );
}

/** Standard bubble: tail, sender name, forwarded label and quote around any content. */
function Bubble({
  message,
  mine,
  first,
  last,
  width,
  children,
}: RowProps & { width?: number; children: ReactNode }) {
  const { project, palette, metrics } = useDevice();
  const background = mine ? palette.out : palette.in;
  const bottomTail = metrics.tail === "bottom";
  const showTail = bottomTail ? last : first;
  const r = metrics.radius;
  const flatCorner = showTail && !bottomTail;
  const showName = project.chat.kind === "group" && !mine && first;

  return (
    <div
      style={{
        position: "relative",
        width: width ?? "fit-content",
        maxWidth: width ?? metrics.maxWidth,
        background,
        color: mine ? palette.outText : palette.inText,
        borderRadius: r,
        borderTopRightRadius: flatCorner && mine ? 0 : r,
        borderTopLeftRadius: flatCorner && !mine ? 0 : r,
        boxShadow: project.theme === "light" ? "0 .5px .8px rgba(0,0,0,.1)" : undefined,
      }}
    >
      {showTail && <Tail mine={mine} color={background} />}
      <div style={{ position: "relative" }}>
        {showName && <SenderName message={message} />}
        {message.forwarded && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: `${metrics.padY - 2}px ${metrics.padX}px 0`,
              color: mine ? palette.outMeta : palette.inMeta,
              fontSize: metrics.metaSize + 1,
              lineHeight: "18px",
              fontStyle: "italic",
            }}
          >
            <ForwardedIcon size={14} />
            Forwarded
          </div>
        )}
        <Quote message={message} mine={mine} />
        {children}
      </div>
    </div>
  );
}

function ForwardButton() {
  const { project, palette } = useDevice();
  const ios = project.device === "iphone" || project.device === "ipad";
  const web = project.device === "web";
  const size = web ? 26 : 32;
  return (
    <div
      style={{
        width: size,
        height: size,
        margin: "0 9px",
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        alignSelf: "center",
        background: palette.share,
        boxShadow: web ? "0 1px 2px rgba(0,0,0,.12)" : undefined,
      }}
    >
      {ios ? (
        <ShareArrow size={18} color="#ffffff" />
      ) : (
        <DoubleArrow size={size * 0.66} color={web ? palette.sub : palette.icon} />
      )}
    </div>
  );
}

/** Time shown in its own small bubble under stickers and single emoji. */
function TimePill({ message, mine }: { message: Message; mine: boolean }) {
  const { palette, project } = useDevice();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: 26.5,
        width: "fit-content",
        marginTop: 4,
        marginLeft: mine ? "auto" : 0,
        padding: "0 12px",
        borderRadius: 14,
        background: mine ? palette.out : palette.in,
        boxShadow: project.theme === "light" ? "0 .5px .8px rgba(0,0,0,.1)" : undefined,
      }}
    >
      <Meta message={message} mine={mine} />
    </div>
  );
}

/* ---------- message bodies ---------- */

/** Stops "really ?" from leaving the question mark alone on the next line. */
const keepPunctuation = (text: string) => text.replace(/ (?=[?!]+(?:\s|$))/g, " ");

function TextBody({ message, mine, first, text }: RowProps & { text?: ReactNode }) {
  const { metrics, project } = useDevice();
  const { padX, padY } = metrics;
  const named = project.chat.kind === "group" && !mine && first;
  const top = message.reply ? Math.min(padY, 4) : named || message.forwarded ? 1 : padY;
  return (
    <div style={{ padding: `${top}px ${padX}px ${padY}px` }}>
      <FitText meta={<Meta message={message} mine={mine} />} maxWidth={metrics.maxWidth - padX * 2}>
        {text ?? <RichText text={keepPunctuation(message.text.trimEnd()) || " "} emojiSize={metrics.emoji} />}
      </FitText>
    </div>
  );
}

function ItalicNote({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  const { metrics } = useDevice();
  return (
    <span style={{ opacity: 0.7, fontStyle: "italic" }}>
      <span style={{ display: "inline-block", verticalAlign: "-0.2em", marginRight: 6, height: metrics.size * 1.1 }}>
        {icon}
      </span>
      {children}
    </span>
  );
}

/** Rounded rectangle that flows into an iOS tail, so photos get a tail too. */
function imageTailClip(w: number, h: number, r: number, mine: boolean) {
  const total = w + 7;
  const x = (v: number) => +(mine ? v : total - v).toFixed(2);
  const k = r * 0.45;
  return (
    `M${x(r)} 0L${x(w - r)} 0C${x(w - k)} 0 ${x(w)} ${k} ${x(w)} ${r}` +
    `L${x(w)} ${h - 13}C${x(w)} ${h - 7} ${x(w + 2)} ${h - 2.5} ${x(w + 6.2)} ${h}` +
    `C${x(w + 1)} ${h} ${x(w - 3.5)} ${h - 1} ${x(w - 7)} ${h - 4.2}` +
    `C${x(w - 11)} ${h - 1.2} ${x(w - 15)} ${h} ${x(w - r)} ${h}` +
    `L${x(r)} ${h}C${x(k)} ${h} ${x(0)} ${h - k} ${x(0)} ${h - r}` +
    `L${x(0)} ${r}C${x(0)} ${k} ${x(k)} 0 ${x(r)} 0Z`
  );
}

function HdBadge({ style }: { style?: CSSProperties }) {
  return (
    <span
      style={{
        position: "absolute",
        left: 9,
        bottom: 9,
        padding: "0 2.5px",
        borderRadius: 3,
        background: "#fff",
        color: "#111",
        fontSize: 8.5,
        lineHeight: "10.5px",
        fontWeight: 800,
        ...style,
      }}
    >
      HD
    </span>
  );
}

function EmptyMedia({ label }: { label: string }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        background: "#8b9aa3",
        color: "#fff",
        fontSize: 13,
      }}
    >
      {label}
    </div>
  );
}

const cover: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  maxWidth: "none",
  objectFit: "cover",
  display: "block",
};

function Photo({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export
  return <img src={src} alt="" draggable={false} style={cover} />;
}

function ImageMessage(props: RowProps) {
  const { message, mine, last } = props;
  const { metrics, palette, project } = useDevice();
  const images = message.images ?? [];
  const hasCaption = Boolean(message.text.trim());
  const named = project.chat.kind === "group" && !mine && props.first;
  const plain = !hasCaption && !message.reply && !message.forwarded && !named;
  const album = images.length > 1;

  let w: number;
  let h: number;
  if (album) {
    w = metrics.mediaWidth;
    h = images.length === 2 ? w / 2 : w;
  } else {
    const ratio = message.ratio ?? 1.33;
    w = Math.min(metrics.mediaWidth, metrics.mediaMaxHeight * ratio);
    w = Math.max(w, hasCaption || message.reply ? Math.min(220, metrics.mediaWidth) : 150);
    h = Math.min(w / ratio, metrics.mediaMaxHeight);
  }
  w = Math.round(w);
  h = Math.round(h);

  const extra = message.extraCount || (images.length > 4 ? images.length - 3 : 0);
  // iOS photos without a caption fill the whole bubble, tail included.
  const fills = plain && metrics.tail === "bottom";
  const tail = fills && last;
  const overlay = (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 46,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
        padding: `0 ${tail && mine ? 18 : 11}px 5px ${tail && !mine ? 18 : 11}px`,
        background: "linear-gradient(to top, rgba(0,0,0,.45), rgba(0,0,0,0))",
      }}
    >
      <Meta message={message} mine={mine} onMedia />
    </div>
  );

  const media = !images.length ? (
    <EmptyMedia label="Add a photo" />
  ) : !album ? (
    <Photo src={images[0]} />
  ) : (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: mine ? palette.out : palette.in,
        display: "grid",
        gap: 2,
        gridTemplateColumns: "1fr 1fr",
        gridAutoRows: "1fr",
      }}
    >
      {images.slice(0, 4).map((src, i) => (
        <div
          key={i}
          style={{ position: "relative", overflow: "hidden", gridColumn: images.length === 3 && i === 0 ? "span 2" : undefined }}
        >
          <Photo src={src} />
          {message.hd && <HdBadge style={{ left: 7, bottom: 7 }} />}
          {extra > 0 && i === Math.min(images.length, 4) - 1 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                background: "rgba(0,0,0,.5)",
                color: "#fff",
                fontSize: 28,
              }}
            >
              +{extra}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  if (fills) {
    return (
      <div style={{ position: "relative", width: w, height: h }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            height: h,
            width: tail ? w + 7 : w,
            [mine ? "left" : "right"]: 0,
            overflow: "hidden",
            borderRadius: tail ? 0 : metrics.radius,
            clipPath: tail ? `path("${imageTailClip(w, h, metrics.radius, mine)}")` : undefined,
          }}
        >
          {media}
          {overlay}
        </div>
        {message.hd && !album && <HdBadge />}
      </div>
    );
  }

  const inset = metrics.mediaInset;
  const outer = w + inset * 2;
  const innerRadius = Math.max(metrics.radius - inset, 5);
  const square = named || message.reply || message.forwarded;
  return (
    <Bubble {...props} width={outer}>
      <div style={{ padding: inset, paddingBottom: hasCaption ? 0 : inset, paddingTop: square ? inset + 4 : inset }}>
        <div
          style={{
            position: "relative",
            height: h,
            overflow: "hidden",
            borderRadius: innerRadius,
            borderTopLeftRadius: square && !inset ? 0 : innerRadius,
            borderTopRightRadius: square && !inset ? 0 : innerRadius,
            borderBottomLeftRadius: hasCaption && !inset ? 0 : innerRadius,
            borderBottomRightRadius: hasCaption && !inset ? 0 : innerRadius,
          }}
        >
          {media}
          {message.hd && !album && <HdBadge />}
          {!hasCaption && overlay}
        </div>
      </div>
      {hasCaption && (
        <div style={{ padding: `${Math.min(metrics.padY, 6)}px ${metrics.padX}px ${metrics.padY}px` }}>
          <FitText meta={<Meta message={message} mine={mine} />} maxWidth={outer - metrics.padX * 2}>
            <RichText text={keepPunctuation(message.text.trimEnd())} emojiSize={metrics.emoji} />
          </FitText>
        </div>
      )}
    </Bubble>
  );
}

function StickerMessage({ message, mine }: RowProps) {
  const { metrics } = useDevice();
  const src = message.images?.[0];
  return (
    <div>
      <div style={{ position: "relative", width: metrics.sticker, height: metrics.sticker, marginLeft: mine ? "auto" : 0 }}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export
          <img src={src} alt="" draggable={false} style={{ ...cover, objectFit: "contain" }} />
        ) : (
          <EmptyMedia label="Add a sticker" />
        )}
      </div>
      <TimePill message={message} mine={mine} />
    </div>
  );
}

function waveform(id: string, count: number) {
  let hash = 7;
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) % 99991;
  return Array.from({ length: count }, (_, i) => {
    hash = (hash * 137 + 29 + i) % 99991;
    const v = (hash % 100) / 100;
    return v < 0.2 ? 0.14 : 0.2 + v * 0.8;
  });
}

function VoiceMessage(props: RowProps) {
  const { message, mine } = props;
  const { project, palette, metrics } = useDevice();
  const ios = metrics.tail === "bottom";
  const member = mine ? null : findMember(project, message.from);
  const size = ios ? 45 : 46;
  const meta = mine ? palette.outMeta : palette.inMeta;
  const tint = message.played ? palette.voiceDot : ios ? palette.voiceDot : palette.accent;
  const background = mine ? palette.out : palette.in;

  const avatar = (
    <div style={{ position: "relative", flexShrink: 0 }}>
      <Avatar src={mine ? project.me.avatar : member?.avatar} color={member?.color ?? 5} size={size} />
      <div style={{ position: "absolute", bottom: 0, [mine ? "right" : "left"]: -7 }}>
        <div style={{ position: "absolute", inset: "0 3px", borderRadius: 8, background }} />
        <MicIcon size={19} color={tint} style={{ position: "relative" }} />
      </div>
    </div>
  );

  return (
    <Bubble {...props} width={metrics.voiceWidth}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          height: ios ? 74 : 62,
          padding: mine ? "0 16px 0 11px" : "0 11px 0 24px",
        }}
      >
        {mine && avatar}
        <PlayIcon size={20} color={palette.sub} />
        <div style={{ position: "relative", flex: 1, height: "100%" }}>
          <div
            style={{
              position: "absolute",
              left: 4,
              right: 0,
              top: ios ? 27 : 18,
              height: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {waveform(message.id, 30).map((v, i) => (
              <div key={i} style={{ width: 2.3, height: Math.max(2.3, v * 19), borderRadius: 2, background: palette.voiceBar }} />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: -2,
              top: ios ? 31 : 22,
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: tint,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: ios ? 4 : 3,
              display: "flex",
              justifyContent: "space-between",
              color: meta,
              fontSize: metrics.metaSize,
              lineHeight: "16px",
            }}
          >
            <span>{message.duration || "0:00"}</span>
            <Meta message={message} mine={mine} />
          </div>
        </div>
        {!mine && avatar}
      </div>
    </Bubble>
  );
}

function CallMessage(props: RowProps) {
  const { message, mine } = props;
  const { palette, metrics, project } = useDevice();
  const ios = metrics.tail === "bottom";
  const kind = message.callVideo ? "video call" : "voice call";
  const title = message.callMissed ? `Missed ${kind}` : kind[0].toUpperCase() + kind.slice(1);
  const iconColor = message.callMissed ? palette.danger : mine ? palette.outText : palette.inText;
  return (
    <Bubble {...props}>
      <div style={{ padding: metrics.quoteInset }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: ios ? 8.5 : 10,
            minWidth: 187,
            height: ios ? 60 : 56,
            padding: "0 8px",
            borderRadius: metrics.quoteRadius,
            background: palette.quoteShade,
          }}
        >
          <div
            style={{
              width: ios ? 44 : 40,
              height: ios ? 44 : 40,
              borderRadius: "50%",
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              background: project.theme === "light" ? "rgba(255,255,255,.65)" : "rgba(255,255,255,.1)",
            }}
          >
            <CallIcon size={19} color={iconColor} video={message.callVideo} outgoing={mine} />
          </div>
          <div style={{ flex: 1, whiteSpace: "nowrap" }}>
            <div style={{ fontSize: 15, lineHeight: "22px", fontWeight: project.device === "android" ? 500 : 600 }}>{title}</div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 14, lineHeight: "20px" }}>
              <span style={{ fontSize: ios ? 15 : 13.5, color: mine ? palette.outMeta : palette.inMeta }}>{message.text}</span>
              <span style={{ marginBottom: -5 }}>
                <Meta message={message} mine={mine} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Bubble>
  );
}

function MessageBody(props: RowProps) {
  const { message, mine } = props;
  const { metrics } = useDevice();
  switch (message.type) {
    case "image":
      return <ImageMessage {...props} />;
    case "sticker":
      return <StickerMessage {...props} />;
    case "voice":
      return <VoiceMessage {...props} />;
    case "call":
      return <CallMessage {...props} />;
    case "deleted":
      return (
        <Bubble {...props}>
          <TextBody
            {...props}
            text={
              <ItalicNote icon={<BlockIcon size={metrics.size} />}>
                {message.text || (mine ? "You deleted this message" : "This message was deleted")}
              </ItalicNote>
            }
          />
        </Bubble>
      );
    case "viewonce":
      return (
        <Bubble {...props}>
          <TextBody
            {...props}
            text={
              <ItalicNote icon={<ViewOnceIcon size={metrics.size * 1.15} one={message.text.toLowerCase() !== "opened"} />}>
                {message.text || "Photo"}
              </ItalicNote>
            }
          />
        </Bubble>
      );
    default: {
      const jumbo = jumboCount(message.text);
      const bare = jumbo === 1 && !message.reply && !message.forwarded;
      if (bare) {
        return (
          <div>
            <div style={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start", padding: "0 6px 2px" }}>
              <EmojiText text={message.text.trim()} size={58} />
            </div>
            <TimePill message={message} mine={mine} />
          </div>
        );
      }
      if (jumbo) {
        return (
          <Bubble {...props}>
            <div style={{ padding: `${metrics.padY + 2}px ${metrics.padX}px ${metrics.padY - 3}px` }}>
              <div style={{ display: "flex", gap: 7 }}>
                <EmojiText text={message.text.replace(/\s/g, "")} size={36} />
              </div>
              <div style={{ marginTop: 8, textAlign: "right", lineHeight: "16px" }}>
                <Meta message={message} mine={mine} />
              </div>
            </div>
          </Bubble>
        );
      }
      return (
        <Bubble {...props}>
          <TextBody {...props} />
        </Bubble>
      );
    }
  }
}

/* ---------- centred rows ---------- */

function Centered({ message }: { message: Message }) {
  const { palette, metrics, project } = useDevice();
  const shadow = project.theme === "light" ? "0 .5px 1px rgba(0,0,0,.08)" : undefined;

  if (message.type === "encryption") return <EncryptionNotice message={message} />;

  if (message.type === "card") {
    const who = chatIdentity(project);
    return (
      <div
        style={{
          width: 344,
          margin: "0 auto",
          padding: "31px 15.5px 15.5px",
          borderRadius: 26,
          background: palette.card,
          color: palette.text,
          textAlign: "center",
          boxShadow: shadow,
        }}
      >
        <div style={{ display: "grid", placeItems: "center" }}>
          <Avatar src={who.avatar} color={who.color} size={56} group={who.group} />
        </div>
        <div style={{ marginTop: 26, fontSize: 18, lineHeight: "26px", fontWeight: 600 }}>
          <EmojiText text={who.name} />
        </div>
        <div style={{ margin: "8px 0 16px", color: palette.sub, fontSize: 15, lineHeight: "22px", whiteSpace: "pre-line" }}>
          <EmojiText text={message.text} />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            color: palette.accent,
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          <InfoIcon size={16} /> Safety tools
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 24, fontSize: 16, fontWeight: 600 }}>
          {[
            { label: "Block", color: palette.danger, icon: <BlockIcon size={18} /> },
            { label: "Add", color: palette.text, icon: <AddPersonIcon size={19} /> },
          ].map(({ label, color, icon }) => (
            <div
              key={label}
              style={{
                flex: 1,
                height: 39,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                color,
                background: palette.cardButton,
              }}
            >
              {icon}
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const system = message.type === "system";
  return (
    <div
      dir="auto"
      style={{
        width: "fit-content",
        maxWidth: Math.min(metrics.maxWidth, 440),
        margin: "0 auto",
        padding: system ? "7px 14px" : metrics.chipPad,
        borderRadius: system ? Math.min(metrics.chipRadius, 10) : metrics.chipRadius,
        background: palette.chip,
        color: palette.chipText,
        boxShadow: shadow,
        fontSize: system ? metrics.chipSize - 0.5 : metrics.chipSize,
        lineHeight: "17.5px",
        fontWeight: system ? 400 : metrics.tail === "top" ? 500 : 600,
        textAlign: "center",
        whiteSpace: "pre-line",
        overflowWrap: "anywhere",
      }}
    >
      <EmojiText text={message.text} />
    </div>
  );
}

// Measured from the real notice: on iPhone it's 281pt wide, with 15pt text on 20pt lines.
// The box shrinks to its longest line. The iPhone text width keeps the real 3-line wrapping:
// Apple's font needs 252-275px, and the wider fallback font needs 275-297px.
const NOTICE = {
  apple: { fontSize: 15, line: 20, maxWidth: 0, padX: 14, padY: 6.5, radius: 8 },
  android: { fontSize: 13.5, line: 18.5, maxWidth: 310, padX: 12, padY: 6, radius: 8 },
  web: { fontSize: 12.5, line: 18, maxWidth: 460, padX: 12, padY: 6, radius: 7.5 },
};

function EncryptionNotice({ message }: { message: Message }) {
  const { project, palette, metrics } = useDevice();
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const appleFont = useAppleDevice();
  const kind = metrics.tail === "bottom" ? "apple" : project.device === "web" ? "web" : "android";
  const size = { ...NOTICE[kind] };
  if (kind === "apple") size.maxWidth = (appleFont ? 264 : 286) + size.padX * 2;
  const light = project.theme === "light";
  const color = light ? "#5a4a1c" : "#f0d494";

  useIsoLayoutEffect(() => {
    const el = box.current;
    const inner = text.current;
    if (!el || !inner) return;
    el.style.width = "";
    // Undo any preview zoom, then fit the box to the longest wrapped line.
    const scale = el.getBoundingClientRect().width / el.offsetWidth || 1;
    let left = Infinity;
    let right = -Infinity;
    for (const r of inner.getClientRects()) {
      left = Math.min(left, r.left);
      right = Math.max(right, r.right);
    }
    if (right > left) el.style.width = `${Math.ceil((right - left) / scale + size.padX * 2 + 1)}px`;
  });

  return (
    <div
      ref={box}
      dir="auto"
      style={{
        maxWidth: size.maxWidth,
        margin: "0 auto",
        padding: `${size.padY}px ${size.padX}px`,
        borderRadius: size.radius,
        background: light ? "#fff3c4" : palette.chip,
        color,
        boxShadow: light ? "0 .5px 1px rgba(0,0,0,.08)" : undefined,
        fontSize: size.fontSize,
        lineHeight: `${size.line}px`,
        textAlign: "center",
        whiteSpace: "pre-line",
        overflowWrap: "anywhere",
      }}
    >
      <span ref={text}>
        <LockGlyph color={color} />
        <EmojiText text={message.text.trim()} /> <span style={{ fontWeight: 600 }}>Learn more</span>
      </span>
    </div>
  );
}

function LockGlyph({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 12 15"
      aria-hidden
      style={{ display: "inline-block", width: "0.78em", height: "0.98em", margin: "0 0.38em 0 0", verticalAlign: "-0.1em" }}
    >
      <path d="M3.200 6.200V4.300a2.800 2.800 0 0 1 5.600 0v1.900" fill="none" stroke={color} strokeWidth="1.700" />
      <rect x="0.600" y="6" width="10.800" height="8.400" rx="2" fill={color} />
    </svg>
  );
}

/* ---------- list ---------- */

function Row(props: RowProps) {
  const { message, mine, first, last } = props;
  const { project, palette, metrics } = useDevice();
  const group = project.chat.kind === "group" && !mine;
  const avatarHere = metrics.tail === "bottom" ? last : first;
  const member = findMember(project, message.from);
  const media = message.type === "image" || message.type === "sticker";

  return (
    <div style={{ display: "flex", flexDirection: mine ? "row-reverse" : "row" }}>
      {group && (
        <div
          style={{
            width: GROUP_AVATAR + 9,
            marginLeft: -6,
            flexShrink: 0,
            display: "flex",
            alignItems: metrics.tail === "bottom" ? "flex-end" : "flex-start",
          }}
        >
          {avatarHere && <Avatar src={member.avatar} color={member.color} size={GROUP_AVATAR} />}
        </div>
      )}
      <div style={{ position: "relative", marginBottom: message.reaction ? REACTION_SPACE : 0, minWidth: 0 }}>
        <MessageBody {...props} />
        {message.reaction && (
          <div
            style={{
              position: "absolute",
              bottom: 2 - REACTION_SPACE - 3,
              [mine ? "right" : "left"]: 10,
              display: "flex",
              alignItems: "center",
              gap: 2,
              height: 26,
              padding: "0 8px",
              borderRadius: 13,
              border: `1px solid ${palette.chatBg}`,
              background: palette.in,
              color: palette.sub,
              fontSize: 13,
              whiteSpace: "nowrap",
            }}
          >
            <EmojiText text={message.reaction} size={17} />
            {(message.reactionCount ?? 0) > 1 && <span style={{ marginLeft: 2 }}>{message.reactionCount}</span>}
          </div>
        )}
      </div>
      {media && message.shareButton && <ForwardButton />}
    </div>
  );
}

export function MessageList({
  padTop = 10,
  padBottom = 8,
  onMaxScroll,
}: {
  padTop?: number;
  padBottom?: number;
  onMaxScroll?: (max: number) => void;
}) {
  const { project, metrics } = useDevice();
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const { messages, fullLength } = project;

  useIsoLayoutEffect(() => {
    const outerEl = outer.current;
    const innerEl = inner.current;
    if (!outerEl || !innerEl) return;
    const update = () => setMax(Math.max(0, innerEl.offsetHeight - outerEl.offsetHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(outerEl);
    observer.observe(innerEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => onMaxScroll?.(max), [max, onMaxScroll]);

  const shift = fullLength ? 0 : Math.min(project.scroll, max);

  return (
    <div
      ref={outer}
      style={{
        position: "relative",
        flex: fullLength ? "1 0 auto" : "1 1 0",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
      }}
    >
      <div
        ref={inner}
        style={{
          flexShrink: 0,
          padding: `${padTop}px ${metrics.edgeRight ?? metrics.edge}px ${padBottom}px ${metrics.edge}px`,
          transform: shift ? `translateY(${shift}px)` : undefined,
        }}
      >
        {messages.map((message, i) => {
          const prev = messages[i - 1];
          const next = messages[i + 1];
          const joins = (other?: Message) =>
            Boolean(other && !CENTERED.has(other.type) && !CENTERED.has(message.type) && other.from === message.from);
          const centered = CENTERED.has(message.type);
          const first = !joins(prev);
          const last = !joins(next);
          const space = i === 0 ? 0 : first ? metrics.groupGap : metrics.gap;
          return (
            <div key={message.id} data-message={message.id} style={{ marginTop: space }}>
              {centered ? (
                <Centered message={message} />
              ) : (
                <Row message={message} mine={message.from === "me"} first={first} last={last} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
