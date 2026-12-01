"use client";

import type { CSSProperties, ReactNode } from "react";
import { nameColor } from "@/lib/themes";
import { formatTime } from "@/lib/time";
import { chatIdentity, findMember, type ChatRow } from "@/lib/types";
import { Avatar } from "./Avatar";
import { useDevice } from "./context";
import {
  AndroidVideoIcon,
  ArchiveIcon,
  ArrowLeft,
  Bolt,
  CameraIcon,
  ChatsIcon,
  ChevronDown,
  ChevronLeft,
  DotsHorizontal,
  DotsVertical,
  DoubleChevronDown,
  LockRotateIcon,
  MicIcon,
  NetworkBadge,
  PaperclipIcon,
  PeopleIcon,
  PhoneIcon,
  PlusIcon,
  RupeeIcon,
  SearchIcon,
  SidebarIcon,
  SignalIcon,
  StarIcon,
  StatusIcon,
  StickerFaceIcon,
  StickerIcon,
  TickIcon,
  TimerIcon,
  TopbarIcon,
  VideoIcon,
} from "./icons";
import { MessageList } from "./Messages";
import { EmojiText } from "./RichText";

export interface ShellProps {
  onMaxScroll?: (max: number) => void;
}

export const row: CSSProperties = { display: "flex", alignItems: "center" };
export const clip: CSSProperties = { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };

/* ---------- shared pieces ---------- */

export function Wallpaper({ style }: { style?: CSSProperties }) {
  const { project, palette } = useDevice();
  const { mode, image, color, dim } = project.wallpaper;
  const doodles = mode === "default" && project.device !== "ipad";
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: mode === "plain" ? color : palette.chatBg,
        backgroundImage: doodles ? `url(/wallpaper/doodle-${project.theme}.svg)` : undefined,
        backgroundSize: "410px 620px",
        ...style,
      }}
    >
      {mode === "image" && image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export */}
          <img
            src={image}
            alt=""
            draggable={false}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${dim / 100})` }} />
        </>
      )}
    </div>
  );
}

export function Circle({ size, background, border, children, style }: { size: number; background: string; border?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background,
        border: border ? `1px solid ${border}` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function ScrollButton({ style }: { style: CSSProperties }) {
  const { project, palette } = useDevice();
  if (!project.scroll || project.fullLength) return null;
  const android = project.device === "android";
  return (
    <Circle
      size={32}
      background={palette.float}
      style={{ position: "absolute", boxShadow: "0 1px 3px rgba(0,0,0,.18)", ...style }}
    >
      {android ? <DoubleChevronDown size={18} color={palette.sub} /> : <ChevronDown size={17} color={palette.icon} />}
    </Circle>
  );
}

function AppleBattery({ width = 25, height = 13 }: { width?: number; height?: number }) {
  const { project } = useDevice();
  const { battery, charging, lowPower, showPercent } = project.status;
  const dark = project.theme === "dark";
  const normal = dark ? "#ffffff" : "#000000";
  const fill = charging ? "#34c759" : lowPower ? (dark ? "#ffd60a" : "#f7ce46") : battery <= 20 ? "#ff3b30" : normal;
  // Like iOS, one colour that reads on both the fill and the grey behind it.
  const label = fill === normal ? (dark ? "#000000" : "#ffffff") : lowPower || charging ? "#111111" : "#ffffff";
  return (
    <div style={{ ...row, gap: 1 }}>
      <div
        style={{
          position: "relative",
          width,
          height,
          borderRadius: height * 0.32,
          overflow: "hidden",
          background: dark ? "#8b8b8d" : "#b9b8b5",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${battery}%`, background: fill }} />
        {(showPercent || charging) && (
          <div
            style={{
              ...row,
              position: "absolute",
              inset: 0,
              justifyContent: "center",
              color: label,
              fontSize: height * 0.88,
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: -0.3,
            }}
          >
            {showPercent && battery}
            {charging && <Bolt size={height * 0.62} color={label} />}
          </div>
        )}
      </div>
      <div style={{ width: 1.5, height: 4.5, borderRadius: "0 2px 2px 0", background: dark ? "#8b8b8d" : "#b9b8b5" }} />
    </div>
  );
}

export function DisappearingBadge({ background }: { background: string }) {
  const { project, palette } = useDevice();
  if (!project.chat.disappearing) return null;
  return (
    <Circle size={17} background={background} style={{ position: "absolute", right: -3, bottom: -2 }}>
      <TimerIcon size={14} color={palette.sub} />
    </Circle>
  );
}

export function HeaderName({ size, subSize, weight }: { size: number; subSize: number; weight: number }) {
  const { project, palette } = useDevice();
  const who = chatIdentity(project);
  const subtitle =
    project.chat.subtitle ||
    (who.group ? [...project.chat.members.map((member) => member.name), "You"].join(", ") : "");
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ ...clip, fontSize: size, lineHeight: 1.25, fontWeight: weight }}>
        <EmojiText text={who.name} size="1.1em" />
      </div>
      {subtitle && (
        <div style={{ ...clip, fontSize: subSize, lineHeight: 1.25, color: palette.sub }}>
          <EmojiText text={subtitle} size="1.1em" />
        </div>
      )}
    </div>
  );
}

export function Draft({ placeholder, style }: { placeholder: string; style?: CSSProperties }) {
  const { project, palette } = useDevice();
  const draft = project.composer.draft;
  return (
    <div style={{ ...clip, flex: 1, minWidth: 0, color: draft ? palette.text : palette.placeholder, ...style }}>
      {draft ? <EmojiText text={draft} size="1.15em" /> : placeholder}
    </div>
  );
}

function ChatRowText({ chat }: { chat: ChatRow }) {
  const textSize = 15.5;
  const { palette } = useDevice();
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ ...row, gap: 8 }}>
        <div style={{ ...clip, flex: 1, fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>
          <EmojiText text={chat.name} size="1.1em" />
        </div>
        <div style={{ fontSize: textSize - 1, color: chat.unread ? palette.accent : palette.sub }}>{chat.time}</div>
      </div>
      <div style={{ ...row, gap: 5, alignItems: "flex-start", color: palette.sub, fontSize: textSize, lineHeight: 1.45 }}>
        {chat.tick !== "none" && (
          <span style={{ paddingTop: 6 }}>
            <TickIcon status={chat.tick} color={palette.tick} muted={palette.sub} width={16} />
          </span>
        )}
        <div style={{ flex: 1, maxHeight: textSize * 1.45 * 2, overflow: "hidden", overflowWrap: "anywhere" }}>
          <EmojiText text={chat.preview} size="1.15em" />
        </div>
        {chat.unread > 0 && (
          <span
            style={{
              minWidth: 20,
              height: 20,
              padding: "0 6px",
              borderRadius: 10,
              background: palette.accent,
              color: palette.micIcon === "#ffffff" ? "#ffffff" : "#0a0a0a",
              fontSize: 12,
              lineHeight: "20px",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {chat.unread}
          </span>
        )}
      </div>
    </div>
  );
}

/** The open chat as it would appear at the top of the chat list. */
export function useActiveRow(): ChatRow & { group: boolean } {
  const { project, times } = useDevice();
  const who = chatIdentity(project);
  const last = [...project.messages].reverse().find((m) => times.has(m.id));
  const labels: Record<string, string> = {
    image: "📷 Photo",
    sticker: "Sticker",
    voice: `🎤 ${last?.duration ?? ""}`,
    call: last?.callVideo ? "Video call" : "Voice call",
    viewonce: "Photo",
    deleted: "This message was deleted",
  };
  const mine = last?.from === "me";
  const prefix = last && who.group && !mine ? `${findMember(project, last.from).name}: ` : "";
  const body = !last ? "" : last.type === "call" ? labels.call : last.text || labels[last.type] || "";
  return {
    id: "active",
    name: who.name,
    avatar: who.avatar,
    color: who.color,
    group: who.group,
    preview: prefix + body,
    time: last ? formatTime(times.get(last.id) ?? 0, project.hour12) : "",
    unread: 0,
    tick: mine && last && last.type !== "call" && last.type !== "deleted" ? last.status : "none",
  };
}

/* ---------- iPhone ---------- */

export function IPhoneShell({ onMaxScroll }: ShellProps) {
  const { project, palette, clock } = useDevice();
  const who = chatIdentity(project);
  const { status, chat, composer } = project;
  const long = project.fullLength;
  const glassShadow = project.theme === "light" ? "0 2px 10px rgba(0,0,0,.05)" : undefined;
  const typing = Boolean(composer.draft);

  return (
    <>
      <div style={{ position: "relative", height: 113, flexShrink: 0, background: palette.bar, zIndex: 2 }}>
        <div style={{ position: "absolute", left: 22, width: 99, top: 18, textAlign: "center", fontSize: 17, lineHeight: "23px", fontWeight: 600 }}>
          {formatTime(clock, project.hour12, false)}
        </div>
        <div style={{ ...row, position: "absolute", right: 32, top: 18, height: 23, gap: 6.5 }}>
          <SignalIcon level={status.signal} color={palette.icon} device="apple" />
          <NetworkBadge network={status.network} color={palette.icon} size={16} />
          <AppleBattery />
        </div>

        <div style={{ ...row, position: "absolute", left: 16, right: 16, top: 59, height: 44 }}>
          <div
            style={{
              ...row,
              justifyContent: "center",
              gap: 2,
              minWidth: 44,
              height: 44,
              padding: chat.backCount ? "0 13px 0 9px" : 0,
              borderRadius: 22,
              flexShrink: 0,
              background: palette.glass,
              border: `1px solid ${palette.glassBorder}`,
              boxShadow: glassShadow,
              fontSize: 17,
            }}
          >
            <ChevronLeft size={23} color={palette.icon} style={{ marginLeft: -3 }} />
            {chat.backCount}
          </div>
          <div style={{ position: "relative", margin: "0 9px 0 8.5px" }}>
            <Avatar src={who.avatar} color={who.color} size={40} group={who.group} />
            <DisappearingBadge background={palette.bar} />
          </div>
          <HeaderName size={17} subSize={13} weight={600} />
          <div
            style={{
              ...row,
              gap: 25,
              height: 44,
              marginLeft: 8,
              padding: "0 13px",
              borderRadius: 22,
              flexShrink: 0,
              background: palette.glass,
              border: `1px solid ${palette.glassBorder}`,
              boxShadow: glassShadow,
            }}
          >
            <VideoIcon size={28} color={palette.icon} />
            <PhoneIcon size={22} color={palette.icon} />
          </div>
        </div>
      </div>

      <div style={{ position: "relative", flex: long ? "1 0 auto" : "1 1 0", minHeight: 0, display: "flex", flexDirection: "column" }}>
        <Wallpaper />
        <MessageList onMaxScroll={onMaxScroll} />
        <ScrollButton style={{ right: 9, bottom: 24 }} />
      </div>

      <div style={{ position: "relative", height: 84, flexShrink: 0, background: palette.bar, zIndex: 2 }}>
        <div style={{ ...row, position: "absolute", left: 13.5, right: 9, top: 10, height: 32 }}>
          <PlusIcon size={20} color={palette.icon} />
          <div
            style={{
              ...row,
              flex: 1,
              minWidth: 0,
              height: 32,
              margin: "0 20px 0 13.5px",
              padding: "0 12px",
              borderRadius: 16,
              background: palette.field,
              border: `1px solid ${palette.fieldBorder}`,
              fontSize: 16,
            }}
          >
            <Draft placeholder="" />
            <StickerIcon size={19} color={palette.icon} />
          </div>
          {!typing && composer.showPay && <RupeeIcon size={20.5} color={palette.icon} style={{ marginRight: 19 }} />}
          {!typing && <CameraIcon size={24} color={palette.icon} style={{ marginRight: 12 }} />}
          <Circle size={32} background={palette.mic}>
            {typing ? <SendGlyph color={palette.micIcon} size={17} /> : <MicIcon size={19} color={palette.micIcon} />}
          </Circle>
        </div>
        {status.homeIndicator && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 8.5,
              width: 140,
              height: 5,
              marginLeft: -70,
              borderRadius: 3,
              background: palette.icon,
            }}
          />
        )}
      </div>
    </>
  );
}

export function SendGlyph({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block" }} aria-hidden>
      <path d="M3 20.500V3.500c0-.8.800-1.300 1.500-1l18 8.600c.7.300.7 1.400 0 1.700l-18 8.700c-.7.300-1.500-.2-1.500-1ZM5 10l8 2-8 2z" fillRule="evenodd" />
    </svg>
  );
}

/* ---------- Android ---------- */

function AndroidBattery() {
  const { project, palette } = useDevice();
  const { battery, charging, lowPower, showPercent } = project.status;
  const normal = palette.icon;
  const fill = charging ? "#34b552" : lowPower ? "#e09a2d" : battery <= 20 ? "#ef4444" : normal;
  const onFill = fill === normal && project.theme === "dark" ? "#0b1014" : "#ffffff";
  // The space inside the outline, and how much of it is filled.
  const box = { x: 2.6, y: 2.6, width: 18.8, height: 7.3 };
  const level = (box.width * battery) / 100;

  const layer = (x: number, width: number, color: string) => (
    <svg x={x} y={0} width={width} height={12.5} viewBox={`${x} 0 ${width} 12.5`} overflow="hidden">
      {/* Roboto's digits are 0.711em tall, so this baseline centres them exactly. */}
      <text x={12} y={6.25 + (0.711 * 8) / 2} textAnchor="middle" fontSize={8} fontWeight={600} fill={color}>
        {battery}
      </text>
    </svg>
  );

  return (
    <div style={{ ...row, gap: 1.5 }}>
      <svg width={26.4} height={12.5} viewBox="0 0 26.4 12.5" style={{ display: "block", overflow: "hidden" }} aria-hidden>
        <rect x={0.65} y={0.65} width={22.7} height={11.2} rx={3.6} fill="none" stroke={normal} strokeWidth={1.3} />
        <rect x={24.6} y={4} width={1.6} height={4.5} rx={0.8} fill={normal} />
        <rect {...box} width={level} rx={Math.min(1.7, level / 2)} fill={fill} />
        {/* The number is drawn twice, so each half contrasts with whatever is behind it. */}
        {showPercent && level < box.width && layer(box.x + level, box.width - level, normal)}
        {showPercent && layer(box.x, level, onFill)}
      </svg>
      {charging && <Bolt size={10} color={palette.icon} />}
    </div>
  );
}

export function AndroidShell({ onMaxScroll }: ShellProps) {
  const { project, palette, clock } = useDevice();
  const who = chatIdentity(project);
  const { status, composer } = project;
  const typing = Boolean(composer.draft);
  const speed = status.netSpeed.trim().split(/\s+/);

  return (
    <>
      <Wallpaper style={{ top: 90 }} />
      <div
        style={{
          position: "relative",
          height: 90.500,
          flexShrink: 0,
          background: palette.bar,
          zIndex: 2,
          boxShadow: project.theme === "light" ? "0 .5px 0 rgba(0,0,0,.08)" : undefined,
        }}
      >
        <div style={{ ...row, position: "absolute", left: 20.5, right: 20, top: 13, height: 20 }}>
          <span style={{ fontSize: 14.5, fontWeight: 500 }}>{formatTime(clock, project.hour12, false)}</span>
          <div style={{ flex: 1 }} />
          <div style={{ ...row, gap: 5.5 }}>
            {speed[0] && (
              <div style={{ fontSize: 8, lineHeight: "8px", fontWeight: 700, textAlign: "center" }}>
                {speed[0]}
                {speed[1] && <br />}
                {speed[1]}
              </div>
            )}
            <SignalIcon level={status.signal} color={palette.icon} device="android" />
            <NetworkBadge network={status.network} color={palette.icon} size={status.network === "wifi" ? 14.5 : 11} />
            <AndroidBattery />
            {status.privacyDot && <div style={{ width: 6.5, height: 6.5, borderRadius: "50%", background: "#34c759" }} />}
          </div>
        </div>

        <div style={{ ...row, position: "absolute", left: 13, right: 14, top: 38, height: 49 }}>
          <ArrowLeft size={20.5} color={palette.icon} />
          <div style={{ position: "relative", margin: "0 12px 0 18.5px" }}>
            <Avatar src={who.avatar} color={who.color} size={36} group={who.group} />
            <DisappearingBadge background={palette.bar} />
          </div>
          <HeaderName size={18} subSize={13} weight={500} />
          <div style={{ ...row, gap: 25, marginLeft: 12 }}>
            <AndroidVideoIcon size={24} color={palette.icon} />
            <PhoneIcon size={21.5} color={palette.icon} />
            <DotsVertical size={18.5} color={palette.icon} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          flex: project.fullLength ? "1 0 auto" : "1 1 0",
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MessageList onMaxScroll={onMaxScroll} />
        <ScrollButton style={{ right: 8, bottom: 14 }} />
      </div>

      <div style={{ ...row, position: "relative", gap: 8, flexShrink: 0, padding: "3px 10px 4px 8px", zIndex: 2 }}>
        <div
          style={{
            ...row,
            flex: 1,
            minWidth: 0,
            gap: 14,
            height: 48,
            padding: "0 15px 0 13px",
            borderRadius: 24,
            background: palette.field,
            boxShadow: project.theme === "light" ? "0 .5px 1px rgba(0,0,0,.12)" : undefined,
          }}
        >
          <StickerFaceIcon size={21} color={palette.placeholder} />
          <Draft placeholder="Message" style={{ fontSize: 17.5 }} />
          <div style={{ ...row, gap: 25 }}>
            <PaperclipIcon size={22} color={palette.placeholder} />
            {!typing && composer.showPay && <RupeeIcon size={20.5} color={palette.placeholder} />}
            {!typing && <CameraIcon size={22} color={palette.placeholder} />}
          </div>
        </div>
        <Circle size={48} background={palette.mic}>
          {typing ? <SendGlyph color={palette.micIcon} size={22} /> : <MicIcon size={22} color={palette.micIcon} />}
        </Circle>
      </div>
    </>
  );
}

/* ---------- iPad ---------- */

const SIDEBAR_ITEMS = [
  { label: "Chats", icon: ChatsIcon },
  { label: "Updates", icon: StatusIcon },
  { label: "Communities", icon: PeopleIcon },
  { label: "Calls", icon: PhoneIcon },
];

export function IPadShell({ onMaxScroll }: ShellProps) {
  const { project, palette, clock } = useDevice();
  const who = chatIdentity(project);
  const active = useActiveRow();
  const { status, composer, sidebar } = project;
  const typing = Boolean(composer.draft);
  const top = sidebar ? 32 : 88;
  const glass: CSSProperties = {
    ...row,
    height: 44,
    borderRadius: 22,
    background: palette.glass,
    border: `1px solid ${palette.glassBorder}`,
  };
  const chats = [active, ...project.chatList];

  return (
    <div style={{ position: "relative", flex: "1 0 auto", display: "flex", height: project.fullLength ? undefined : "100%" }}>
      {sidebar && (
        <div style={{ position: "relative", width: 280, flexShrink: 0, background: palette.panelAlt, fontSize: 17 }}>
          <div style={{ ...row, position: "absolute", left: 10, right: 10, top, justifyContent: "space-between" }}>
            <div style={{ ...glass, padding: "0 16px", fontWeight: 500 }}>Edit</div>
            <Circle size={44} background={palette.glass} border={palette.glassBorder}>
              <TopbarIcon size={27} color={palette.icon} />
            </Circle>
          </div>
          <div style={{ padding: "95px 16px 0 20px" }}>
            {SIDEBAR_ITEMS.map(({ label, icon: Icon }, i) => (
              <div
                key={label}
                style={{
                  ...row,
                  gap: 9,
                  height: 48,
                  padding: "0 14px",
                  borderRadius: 24,
                  background: i === 0 ? (project.theme === "dark" ? "#323734" : "#e2e1de") : undefined,
                }}
              >
                <Icon size={i === 3 ? 23 : 27} color={palette.icon} style={{ margin: i === 3 ? "0 2px" : 0 }} />
                {label}
              </div>
            ))}
            <div style={{ ...row, justifyContent: "space-between", height: 48, padding: "0 16px", color: palette.sub }}>
              More <ChevronDown size={14} />
            </div>
            {[
              { label: "Archived", icon: ArchiveIcon },
              { label: "Starred", icon: StarIcon },
            ].map(({ label, icon: Icon }) => (
              <div key={label} style={{ ...row, gap: 11, height: 48, padding: "0 16px" }}>
                <Icon size={23} color={palette.icon} />
                {label}
              </div>
            ))}
          </div>
          <div style={{ ...row, position: "absolute", left: 8, bottom: 8, gap: 9, fontWeight: 600 }}>
            <Avatar src={project.me.avatar} color={5} size={28} />
            {project.me.name}
          </div>
        </div>
      )}

      <div
        style={{
          position: "relative",
          width: 376,
          flexShrink: 0,
          overflow: "hidden",
          background: palette.panel,
          borderRight: `1px solid ${palette.divider}`,
        }}
      >
        <div style={{ ...row, position: "absolute", left: 10, right: 10, top, height: 44, justifyContent: "space-between" }}>
          {sidebar ? (
            <Circle size={44} background={palette.glass} border={palette.glassBorder}>
              <DotsHorizontal size={22} color={palette.icon} />
            </Circle>
          ) : (
            <div style={{ ...glass, gap: 20, padding: "0 11px 0 3px" }}>
              <Avatar src={project.me.avatar} color={5} size={36} />
              <DotsHorizontal size={22} color={palette.icon} />
            </div>
          )}
          <span style={{ fontSize: 17, fontWeight: 600, marginRight: sidebar ? 0 : 50 }}>Chats</span>
          <Circle size={44} background={palette.mic}>
            <PlusIcon size={18} color={palette.micIcon} />
          </Circle>
        </div>
        <div style={{ position: "absolute", left: 16, right: 16, top: top + 54 }}>
          <div
            style={{
              ...row,
              gap: 11,
              height: 44,
              padding: "0 13px",
              borderRadius: 22,
              background: palette.selected,
              color: palette.sub,
              fontSize: 17,
            }}
          >
            <SearchIcon size={18} /> Search
          </div>
          <div style={{ ...row, gap: 32, height: 61, paddingLeft: 29, color: palette.sub, fontSize: 17, fontWeight: 500 }}>
            <ArchiveIcon size={18} /> Archived
          </div>
          {chats.map((chat, i) => (
            <div
              key={chat.id}
              style={{
                position: "relative",
                display: "flex",
                gap: 12,
                height: 87,
                padding: "9px 8px 0 10px",
                borderRadius: 10,
                background: i === 0 ? palette.selected : undefined,
              }}
            >
              <Avatar src={chat.avatar} color={chat.color} size={56} group={i === 0 && active.group} />
              <ChatRowText chat={chat} />
              {i > 0 && <div style={{ position: "absolute", left: 78, right: 8, bottom: 0, height: 1, background: palette.divider }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <Wallpaper />
        <MessageList padTop={top + 60} padBottom={84} onMaxScroll={onMaxScroll} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: top + 62,
            background: `linear-gradient(${palette.chatBg} ${project.wallpaper.mode === "default" ? 62 : 52}%, transparent)`,
            opacity: project.wallpaper.mode === "default" ? 0.96 : 0.9,
          }}
        />
        <div style={{ ...row, position: "absolute", left: 22, right: 10, top, height: 44, gap: 11 }}>
          <div style={{ position: "relative" }}>
            <Avatar src={who.avatar} color={who.color} size={36} group={who.group} />
            <DisappearingBadge background={palette.chatBg} />
          </div>
          <HeaderName size={17} subSize={12.5} weight={600} />
          <div style={{ ...glass, gap: 29, padding: "0 12px" }}>
            <VideoIcon size={28} color={palette.icon} />
            <PhoneIcon size={22} color={palette.icon} />
            <DotsHorizontal size={22} color={palette.icon} />
          </div>
        </div>
        <ScrollButton style={{ right: 10, bottom: 88 }} />
        <div style={{ ...row, position: "absolute", left: 10, right: 10, bottom: 30, gap: 9 }}>
          <Circle size={40} background={palette.glass} border={palette.glassBorder}>
            <PlusIcon size={20} color={palette.icon} />
          </Circle>
          <div
            style={{
              ...row,
              flex: 1,
              minWidth: 0,
              height: 40,
              padding: "0 11px 0 16px",
              borderRadius: 20,
              background: palette.field,
              border: `1px solid ${palette.fieldBorder}`,
              fontSize: 17,
            }}
          >
            <Draft placeholder="" />
            <StickerIcon size={19} color={palette.icon} />
          </div>
          {!typing && (
            <Circle size={40} background={palette.glass} border={palette.glassBorder}>
              <CameraIcon size={24} color={palette.icon} />
            </Circle>
          )}
          <Circle size={40} background={palette.mic}>
            {typing ? <SendGlyph color={palette.micIcon} size={19} /> : <MicIcon size={20} color={palette.micIcon} />}
          </Circle>
        </div>
      </div>

      <div style={{ ...row, position: "absolute", left: 16.5, right: 16, top: 6, height: 20, justifyContent: "space-between", fontSize: 13.5 }}>
        <div style={{ ...row, gap: 11 }}>
          <span>{formatTime(clock, project.hour12)}</span>
          <span>{status.date}</span>
          <span style={{ fontWeight: 600 }}>WhatsApp</span>
        </div>
        <div style={{ ...row, gap: 5 }}>
          {status.rotationLock && <LockRotateIcon size={13} color={palette.icon} />}
          <NetworkBadge network={status.network} color={palette.icon} size={13.5} />
          <AppleBattery width={25} height={12.500} />
        </div>
      </div>

      {!sidebar && (
        <div style={{ ...glass, position: "absolute", left: 467, top: 31, width: 246, height: 46, justifyContent: "space-between", padding: "0 18px 0 20px" }}>
          <SidebarIcon size={22} color={palette.icon} />
          <div
            style={{
              display: "grid",
              placeItems: "center",
              width: 44,
              height: 38,
              margin: "0 -8px",
              borderRadius: 20,
              background: project.theme === "dark" ? "#121212" : "#e6e4e0",
            }}
          >
            <ChatsIcon size={24} color={palette.icon} />
          </div>
          <StatusIcon size={21} color={palette.icon} />
          <PeopleIcon size={25} color={palette.icon} />
          <PhoneIcon size={18} color={palette.icon} />
        </div>
      )}
    </div>
  );
}

/** Optional "this isn't real" label. */
export function Disclaimer() {
  const { project } = useDevice();
  if (!project.disclaimer) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 118,
        transform: "translateX(-50%) rotate(-4deg)",
        padding: "5px 14px",
        borderRadius: 6,
        background: nameColor("dark", 2),
        color: "#17161c",
        fontSize: 13,
        fontWeight: 700,
        whiteSpace: "nowrap",
        zIndex: 5,
      }}
    >
      Fake chat. Made with Neversent.
    </div>
  );
}
