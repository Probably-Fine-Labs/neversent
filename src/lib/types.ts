export type Device = "iphone" | "android" | "ipad" | "web";
export type Theme = "dark" | "light";
export type Tick = "pending" | "sent" | "delivered" | "read";
export type Network = "none" | "wifi" | "3G" | "4G" | "LTE" | "5G";

export type MessageType =
  | "text"
  | "image"
  | "sticker"
  | "voice"
  | "call"
  | "viewonce"
  | "deleted"
  | "date"
  | "system"
  | "encryption"
  | "unread"
  | "card";

export type ReplyKind = "text" | "photo" | "voice" | "sticker" | "video";

export interface Reply {
  /** "me" or a member id */
  author: string;
  kind: ReplyKind;
  text: string;
  thumb?: string;
}

export interface Message {
  id: string;
  type: MessageType;
  /** "me" or a member id. Ignored by centred rows (date, system, unread, card). */
  from: string;
  text: string;
  /** Minutes since midnight. Undefined means automatic. */
  time?: number;
  status: Tick;
  images?: string[];
  /** width / height of the first image, so it can be laid out before it loads. */
  ratio?: number;
  /** Extra photos counted on the last album tile ("+5"). */
  extraCount?: number;
  hd?: boolean;
  shareButton?: boolean;
  forwarded?: boolean;
  edited?: boolean;
  starred?: boolean;
  reaction?: string;
  reactionCount?: number;
  reply?: Reply;
  duration?: string;
  played?: boolean;
  callVideo?: boolean;
  callMissed?: boolean;
}

export interface Member {
  id: string;
  name: string;
  avatar?: string;
  /** Index into the name colour palette. */
  color: number;
}

export interface ChatRow {
  id: string;
  name: string;
  avatar?: string;
  color: number;
  preview: string;
  time: string;
  unread: number;
  tick: Tick | "none";
}

export interface Project {
  version: 1;
  device: Device;
  theme: Theme;
  hour12: boolean;
  /** "auto" uses the device's own emoji on Apple devices and Noto everywhere else. */
  emoji: "auto" | "noto" | "system";
  textScale: number;
  fullLength: boolean;
  /** How far the chat is scrolled up from the newest message, in px. */
  scroll: number;
  status: {
    clockAuto: boolean;
    clock: number;
    date: string;
    battery: number;
    charging: boolean;
    lowPower: boolean;
    showPercent: boolean;
    signal: number;
    network: Network;
    netSpeed: string;
    privacyDot: boolean;
    rotationLock: boolean;
    homeIndicator: boolean;
  };
  chat: {
    kind: "direct" | "group";
    /** Group name. In a direct chat the name comes from the first member. */
    groupName: string;
    groupAvatar?: string;
    subtitle: string;
    disappearing: boolean;
    backCount: string;
    /** The first member is the contact in a direct chat. */
    members: Member[];
  };
  me: { name: string; avatar?: string };
  composer: { draft: string; showPay: boolean };
  wallpaper: {
    mode: "default" | "plain" | "image";
    color: string;
    image?: string;
    dim: number;
  };
  colors: { outgoing: string; incoming: string };
  timing: {
    start: number;
    /** Messages sharing a minute. 0 = natural mix of 3 and 4. */
    stack: number;
    step: number;
  };
  sidebar: boolean;
  web: {
    /** Browser window drawn above the page, by button style. */
    browser: "windows" | "mac" | "none";
    /** Empty means automatic, e.g. "(3) WhatsApp". */
    tabTitle: string;
    /** Other open tabs, one per line. */
    tabs: string;
    url: string;
    /** Green dots on Status and Channels. */
    dots: boolean;
    /** The "Get WhatsApp for Windows" strip. */
    banner: boolean;
  };
  chatList: ChatRow[];
  disclaimer: boolean;
  messages: Message[];
}

export const CENTERED: ReadonlySet<MessageType> = new Set(["date", "system", "encryption", "unread", "card"]);

export const DEVICE_SPEC: Record<
  Device,
  { label: string; width: number; height: number; outWidth: number; outHeight: number }
> = {
  iphone: { label: "iPhone", width: 393, height: 852, outWidth: 1179, outHeight: 2556 },
  android: { label: "Android", width: 393, height: 873, outWidth: 1080, outHeight: 2400 },
  ipad: { label: "iPad", width: 1180, height: 820, outWidth: 2360, outHeight: 1640 },
  web: { label: "Web", width: 1440, height: 900, outWidth: 2880, outHeight: 1800 },
};

/** Name, photo and colour shown in the chat header. */
export function chatIdentity(project: Project) {
  const contact = project.chat.members[0];
  return project.chat.kind === "group"
    ? { name: project.chat.groupName, avatar: project.chat.groupAvatar, color: 4, group: true }
    : { name: contact.name, avatar: contact.avatar, color: contact.color, group: false };
}

export function findMember(project: Project, id: string): Member {
  return project.chat.members.find((member) => member.id === id) ?? project.chat.members[0];
}
