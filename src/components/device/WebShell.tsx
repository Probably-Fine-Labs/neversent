"use client";

import type { CSSProperties } from "react";
import { chatIdentity, type ChatRow } from "@/lib/types";
import { Avatar } from "./Avatar";
import { useDevice } from "./context";
import {
  AndroidVideoIcon,
  AssistantIcon,
  BrowserIcon,
  BubblePhoneIcon,
  ChannelsIcon,
  ClockIcon,
  DotsVertical,
  GalleryIcon,
  PlusIcon,
  SearchIcon,
  StatusIcon,
  StickerFaceIcon,
  TickIcon,
  WebArchiveIcon,
  WebChatsIcon,
  WebMicIcon,
  WebPeopleIcon,
  WebPhoneIcon,
} from "./icons";
import { MessageList } from "./Messages";
import { EmojiText } from "./RichText";
import {
  Circle,
  DisappearingBadge,
  Draft,
  HeaderName,
  ScrollButton,
  SendGlyph,
  Wallpaper,
  clip,
  row,
  useActiveRow,
  type ShellProps,
} from "./Shells";

const BANNER_HEIGHT = 62;

/* ---------- browser window ---------- */

const ICON = {
  back: "M20 12H4.500M11.500 5l-7 7 7 7",
  forward: "M4 12h15.500M12.500 5l7 7-7 7",
  reload: "M20 5v5h-5M19.500 10A8 8 0 1 0 20 13.500",
  tune: "M3 7.500h8M17 7.500h4M3 16.500h4M13 16.500h8M14 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5ZM10 14a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z",
  star: "m12 3 2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z",
  puzzle: "M9 5.500a2.300 2.300 0 0 1 4.600 0V7H18v4.400h1a2.300 2.300 0 0 1 0 4.600h-1V20H5v-4.500h1a2.200 2.200 0 0 0 0-4.400H5V7h4z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.500 12h17M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18",
  close: "m6 6 12 12M18 6 6 18",
  down: "m6 9 6 6 6-6",
  minimise: "M5 12h14",
  maximise: "M5.500 5.500h13v13h-13z",
};

function BrowserBar() {
  const { project } = useDevice();
  const { browser, tabTitle, tabs, url } = project.web;
  if (browser === "none") return null;

  const dark = project.theme === "dark";
  const c = dark
    ? { frame: "#1f2020", bar: "#3c3c3c", field: "#282828", text: "#e3e3e3", sub: "#c7c7c7", line: "#5a5b5b" }
    : { frame: "#dfe3ea", bar: "#ffffff", field: "#eef1f6", text: "#1f1f1f", sub: "#474747", line: "#aeb3bc" };
  const unread = project.chatList.filter((chat) => chat.unread > 0).length;
  const title = tabTitle || (unread ? `(${unread}) WhatsApp` : "WhatsApp");
  const others = tabs.split("\n").map((t) => t.trim()).filter(Boolean);
  const tab: CSSProperties = { ...row, position: "relative", flex: "0 1 232px", minWidth: 0, gap: 9, height: 34, padding: "0 10px 0 12px" };
  const flare = (side: "left" | "right"): CSSProperties => ({
    position: "absolute",
    bottom: 0,
    [side]: -8,
    width: 8,
    height: 8,
    background: `radial-gradient(circle at ${side === "left" ? "0 0" : "100% 0"}, transparent 7.500px, ${c.bar} 8px)`,
  });

  return (
    <div
      style={{
        position: "relative",
        zIndex: 3,
        flexShrink: 0,
        color: c.text,
        // Local fonts only, so the preview and the PNG always agree.
        fontFamily: '"Segoe UI", system-ui, sans-serif',
        fontSize: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", height: 41, paddingLeft: browser === "mac" ? 18 : 8, background: c.frame }}>
        {browser === "mac" ? (
          <div style={{ ...row, flexShrink: 0, gap: 8, height: 41, marginRight: 20 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
              <div key={color} style={{ width: 12, height: 12, borderRadius: "50%", background: color }} />
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              width: 28,
              height: 28,
              margin: "0 14px 6px 0",
              borderRadius: 10,
              background: dark ? "#333434" : "#cdd3dd",
            }}
          >
            <BrowserIcon d={ICON.down} size={15} color={c.text} weight={2} />
          </div>
        )}

        <div style={{ ...tab, borderRadius: "10px 10px 0 0", background: c.bar }}>
          <div style={flare("left")} />
          <div style={flare("right")} />
          <div style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 16, height: 16, borderRadius: 8, background: "#25d366" }}>
            <BubblePhoneIcon size={12} />
          </div>
          <div style={{ ...clip, flex: 1 }}>
            <EmojiText text={title} />
          </div>
          <BrowserIcon d={ICON.close} size={13} color={c.sub} weight={2} />
        </div>
        {others.map((name, i) => (
          <div key={i} style={{ ...tab, color: c.sub }}>
            <BrowserIcon d={ICON.globe} size={16} color={c.sub} weight={1.6} />
            <div style={{ ...clip, flex: 1 }}>
              <EmojiText text={name} />
            </div>
            <BrowserIcon d={ICON.close} size={13} color={c.sub} weight={2} />
            <div style={{ position: "absolute", right: 0, top: 9, width: 1, height: 16, background: c.line }} />
          </div>
        ))}
        <div style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 34, height: 34 }}>
          <PlusIcon size={13} color={c.text} weight={2.400} />
        </div>
        <div style={{ flex: "1 0 40px" }} />
        {browser === "windows" &&
          (["minimise", "maximise", "close"] as const).map((name) => (
            <div key={name} style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 46, height: 41 }}>
              <BrowserIcon d={ICON[name]} size={16} color={c.text} weight={1.500} />
            </div>
          ))}
      </div>

      <div
        style={{
          ...row,
          gap: 18,
          height: 44,
          padding: "0 14px",
          background: c.bar,
          borderBottom: `1px solid ${dark ? "#4a4b4b" : "#dfe1e5"}`,
        }}
      >
        <BrowserIcon d={ICON.back} size={18} color={c.sub} />
        <BrowserIcon d={ICON.forward} size={18} color={c.sub} style={{ opacity: 0.4 }} />
        <BrowserIcon d={ICON.reload} size={18} color={c.sub} />
        <div
          style={{
            ...row,
            flex: 1,
            minWidth: 0,
            gap: 11,
            height: 34,
            marginLeft: -6,
            padding: "0 13px 0 5px",
            borderRadius: 17,
            background: c.field,
            fontSize: 14,
          }}
        >
          <Circle size={25} background={c.bar}>
            <BrowserIcon d={ICON.tune} size={15} color={c.sub} />
          </Circle>
          <div style={{ ...clip, flex: 1 }}>{url}</div>
          <BrowserIcon d={ICON.star} size={17} color={c.sub} />
        </div>
        <BrowserIcon d={ICON.puzzle} size={18} color={c.sub} />
        <Avatar src={project.me.avatar} color={5} size={24} />
        <DotsVertical size={17} color={c.sub} />
      </div>
    </div>
  );
}

/* ---------- page ---------- */

function Badge({ count, size }: { count: number; size: number }) {
  const { project, palette } = useDevice();
  return (
    <span
      style={{
        display: "block",
        flexShrink: 0,
        minWidth: size,
        padding: "0 5px",
        borderRadius: size / 2,
        background: palette.mic,
        color: project.theme === "dark" ? "#0a0a0a" : "#ffffff",
        fontSize: 12,
        lineHeight: `${size}px`,
        fontWeight: 500,
        textAlign: "center",
      }}
    >
      {count}
    </span>
  );
}

function Rail({ unread }: { unread: number }) {
  const { project, palette } = useDevice();
  const dark = project.theme === "dark";
  const selected = dark ? "#343636" : "#efedea";
  const dot = project.web.dots && (
    <div style={{ position: "absolute", right: 1.500, top: 4, width: 9.500, height: 9.500, borderRadius: "50%", background: palette.mic }} />
  );
  const slot: CSSProperties = { position: "relative", display: "grid", placeItems: "center", width: 40, height: 40 };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4.700,
        width: 65,
        flexShrink: 0,
        padding: "12px 0 18px",
        background: palette.panelAlt,
        borderRight: `1px solid ${palette.divider}`,
      }}
    >
      <div style={{ ...slot, borderRadius: "50%", background: selected }}>
        <WebChatsIcon size={23} color={palette.text} lines={selected} />
        {unread > 0 && (
          <div style={{ position: "absolute", right: -5, top: -5, borderRadius: 12, border: `1px solid ${palette.panelAlt}` }}>
            <Badge count={unread} size={20} />
          </div>
        )}
      </div>
      <div style={slot}>
        <WebPhoneIcon size={24} color={palette.sub} />
      </div>
      <div style={slot}>
        <StatusIcon size={23} color={palette.sub} weight={2} />
        {dot}
      </div>
      <div style={slot}>
        <ChannelsIcon size={22} color={palette.sub} />
        {dot}
      </div>
      <div style={slot}>
        <WebPeopleIcon size={24} color={palette.sub} />
      </div>
      <div style={{ width: 40, height: 1, margin: "8px 0", background: palette.divider }} />
      <AssistantIcon size={30} />
      <div style={{ flex: 1 }} />
      <div style={{ ...slot, marginBottom: 3 }}>
        <GalleryIcon size={21} color={palette.sub} />
      </div>
      <Avatar src={project.me.avatar} color={5} size={24} />
    </div>
  );
}

function ListRow({ chat, active, group }: { chat: ChatRow; active: boolean; group: boolean }) {
  const { project, palette } = useDevice();
  const unreadColor = project.theme === "dark" ? palette.mic : palette.accent;
  return (
    <div
      style={{
        ...row,
        gap: 15,
        height: 72,
        marginBottom: 4,
        padding: "0 15px 0 13px",
        borderRadius: 12,
        background: active ? palette.selected : undefined,
      }}
    >
      <Avatar src={chat.avatar} color={chat.color} size={49} group={group} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...row, gap: 8, height: 23 }}>
          <div style={{ ...clip, flex: 1, fontSize: 16, lineHeight: "23px" }}>
            <EmojiText text={chat.name} size="1.15em" />
          </div>
          <div
            style={{
              fontSize: 12,
              color: chat.unread ? unreadColor : palette.sub,
              fontWeight: chat.unread ? 500 : 400,
            }}
          >
            {chat.time}
          </div>
        </div>
        <div style={{ ...row, gap: 5, height: 23, color: palette.sub, fontSize: 14 }}>
          {chat.tick !== "none" && <TickIcon status={chat.tick} color={palette.tick} muted={palette.sub} width={16} />}
          <div style={{ ...clip, flex: 1, lineHeight: "23px" }}>
            <EmojiText text={chat.preview} size="1.3em" />
          </div>
          {chat.unread > 0 && <Badge count={chat.unread} size={20} />}
        </div>
      </div>
    </div>
  );
}

function ChatListPanel({ unread }: { unread: number }) {
  const { project, palette } = useDevice();
  const active = useActiveRow();
  const dark = project.theme === "dark";
  const { banner } = project.web;
  const pill = (selected = false): CSSProperties => ({
    ...row,
    height: 32,
    padding: "0 12px",
    borderRadius: 16,
    border: `1px solid ${selected ? (dark ? "#25483d" : "#b5dbb3") : palette.divider}`,
    background: selected ? (dark ? "#103529" : "#d9fdd3") : undefined,
    color: selected ? (dark ? "#d9fdd3" : "#15603e") : palette.sub,
    fontSize: 14.3,
    fontWeight: 500,
    whiteSpace: "nowrap",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 419,
        flexShrink: 0,
        overflow: "hidden",
        background: palette.panel,
        borderRight: `1px solid ${palette.divider}`,
        // Keeps a long chat list from stretching the window.
        contain: "size",
      }}
    >
      <div style={{ ...row, height: 64, padding: "0 20px" }}>
        <span style={{ flex: 1, fontSize: 22.6, fontWeight: 600, letterSpacing: -0.2, color: dark ? palette.text : palette.mic }}>
          WhatsApp
        </span>
        <DotsVertical size={20} color={palette.text} style={{ marginRight: 18 }} />
        <Circle size={40} background={palette.mic}>
          <PlusIcon size={15} color={palette.micIcon} weight={2.800} />
        </Circle>
      </div>
      <div
        style={{
          ...row,
          gap: 14,
          height: 40,
          margin: "3px 20px 0",
          padding: "0 18px",
          borderRadius: 20,
          background: palette.selected,
          color: palette.sub,
          fontSize: 14.3,
        }}
      >
        <SearchIcon size={16} weight={2.600} /> Search or start a new chat
      </div>
      <div style={{ ...row, gap: 8, padding: "10px 20px 0" }}>
        <span style={pill(true)}>All</span>
        <span style={pill()}>Unread{unread > 0 && <span style={{ marginLeft: 4, fontSize: 13 }}>{unread}</span>}</span>
        <span style={pill()}>Favourites</span>
        <span style={pill()}>Groups</span>
        <span style={{ ...pill(), width: 36, padding: 0, justifyContent: "center" }}>
          <PlusIcon size={12} color={palette.sub} weight={3} />
        </span>
      </div>
      <div style={{ ...row, gap: 30, height: 48, margin: "10px 0", paddingLeft: 37, color: palette.sub, fontSize: 16 }}>
        <WebArchiveIcon size={20} /> Archived
      </div>
      <div style={{ padding: "0 19px 0 10px" }}>
        {[active, ...project.chatList].map((chat, i) => (
          <ListRow key={chat.id} chat={chat} active={i === 0} group={i === 0 && active.group} />
        ))}
      </div>
      {banner && (
        <div
          style={{
            ...row,
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            gap: 9,
            height: BANNER_HEIGHT,
            paddingRight: 35,
            borderTop: `1px solid ${palette.divider}`,
            background: palette.panel,
            color: dark ? palette.mic : palette.accent,
            fontSize: 16,
          }}
        >
          <div style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 3, background: palette.mic }}>
            <BubblePhoneIcon size={29} />
          </div>
          Get WhatsApp for Windows
        </div>
      )}
    </div>
  );
}

export function WebShell({ onMaxScroll }: ShellProps) {
  const { project, palette } = useDevice();
  const who = chatIdentity(project);
  const typing = Boolean(project.composer.draft);
  const unread = project.chatList.filter((chat) => chat.unread > 0).length;
  const grow: CSSProperties = { flex: project.fullLength ? "1 0 auto" : "1 1 0", minHeight: 0 };

  return (
    <>
      <BrowserBar />
      <div style={{ ...grow, display: "flex" }}>
        <Rail unread={unread} />
        <ChatListPanel unread={unread} />

        <div style={{ position: "relative", flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <Wallpaper style={{ top: 64 }} />
          <div
            style={{
              ...row,
              position: "relative",
              zIndex: 2,
              gap: 15,
              height: 64,
              flexShrink: 0,
              padding: "0 26px 0 15px",
              background: palette.bar,
              boxShadow: project.theme === "light" ? "0 1px 2px rgba(0,0,0,.1)" : undefined,
            }}
          >
            <div style={{ position: "relative" }}>
              <Avatar src={who.avatar} color={who.color} size={40} group={who.group} />
              <DisappearingBadge background={palette.bar} />
            </div>
            <HeaderName size={16} subSize={13} weight={project.theme === "dark" ? 500 : 400} />
            <div style={{ ...row, gap: 33 }}>
              <AndroidVideoIcon size={24} color={palette.text} />
              <WebPhoneIcon size={24} color={palette.text} />
              <SearchIcon size={21} color={palette.text} weight={2.300} />
              <DotsVertical size={20} color={palette.text} />
            </div>
          </div>
          <MessageList padTop={16} padBottom={10} onMaxScroll={onMaxScroll} />
          <ScrollButton style={{ width: 42, height: 42, right: 17, bottom: 81 }} />
          <div style={{ position: "relative", zIndex: 2, flexShrink: 0, padding: "0 12px 12px" }}>
            <div
              style={{
                ...row,
                height: 52,
                padding: "0 6px 0 17px",
                borderRadius: 26,
                background: palette.field,
                boxShadow: "0 1px 2px rgba(0,0,0,.1)",
              }}
            >
              <PlusIcon size={15} color={palette.text} weight={2.800} style={{ marginRight: 22 }} />
              <StickerFaceIcon size={21} color={palette.text} weight={2.200} style={{ marginRight: 17 }} />
              <Draft placeholder="Type a message" style={{ fontSize: 15 }} />
              {typing ? (
                <>
                  <ClockIcon size={21} color={palette.text} style={{ margin: "0 15px" }} />
                  <Circle size={40} background={palette.mic}>
                    <SendGlyph color={palette.micIcon} size={20} />
                  </Circle>
                </>
              ) : (
                <WebMicIcon size={22} color={palette.text} style={{ margin: "0 8px" }} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
