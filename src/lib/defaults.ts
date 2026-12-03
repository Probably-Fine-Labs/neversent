import type { ChatRow, Message, MessageType, Project } from "./types";

export function newId() {
  return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
}

const STARTER_TEXT: Partial<Record<MessageType, string>> = {
  date: "Today",
  system: "You created this group",
  encryption:
    "Messages and calls are end-to-end encrypted. Only people in this chat can read, listen to, or share them.",
  unread: "3 unread messages",
  call: "No answer",
  viewonce: "Opened",
  card: "Not a contact • No common groups",
};

export function newMessage(
  type: MessageType,
  from: string,
  patch: Partial<Message> = {},
): Message {
  return {
    id: newId(),
    type,
    from,
    text: STARTER_TEXT[type] ?? "",
    status: "read",
    ...(type === "voice" ? { duration: "0:13" } : null),
    ...patch,
  };
}

export const CONTACT_ID = "contact";

const row = (
  id: string,
  name: string,
  color: number,
  preview: string,
  time: string,
  unread = 0,
  tick: ChatRow["tick"] = "none",
): ChatRow => ({ id, name, color, preview, time, unread, tick });

const say = (id: string, from: string, text: string, patch: Partial<Message> = {}): Message => ({
  id,
  type: "text",
  from,
  text,
  status: "read",
  ...patch,
});

// Ids are fixed here so the server and the browser render the same markup.
export const defaultProject: Project = {
  version: 1,
  device: "iphone",
  theme: "dark",
  hour12: false,
  emoji: "auto",
  textScale: 1,
  fullLength: false,
  scroll: 0,
  status: {
    clockAuto: true,
    clock: 13 * 60 + 32,
    date: "Tue 1 Dec",
    battery: 27,
    charging: false,
    lowPower: true,
    showPercent: true,
    signal: 4,
    network: "wifi",
    netSpeed: "",
    privacyDot: false,
    rotationLock: true,
    homeIndicator: true,
  },
  chat: {
    kind: "direct",
    groupName: "House meeting 🏠",
    subtitle: "",
    disappearing: false,
    backCount: "",
    members: [
      { id: CONTACT_ID, name: "Biscuit", color: 0 },
      { id: "g2", name: "Nora", color: 1 },
      { id: "g3", name: "Dev", color: 2 },
    ],
  },
  me: { name: "You" },
  composer: { draft: "", showPay: true },
  wallpaper: { mode: "default", color: "#1f2b3a", dim: 25 },
  colors: { outgoing: "", incoming: "" },
  timing: { start: 13 * 60 + 30, stack: 0, step: 1 },
  sidebar: false,
  web: {
    browser: "windows",
    tabTitle: "",
    tabs: "How to train a dog\nSofas near me",
    url: "web.whatsapp.com",
    dots: true,
    banner: true,
  },
  chatList: [
    row("r1", "Landlord", 2, "The goat cannot stay.", "13:02", 2),
    row("r2", "Gym Buddy", 3, "Leg day is a state of mind", "12:47", 0, "read"),
    row("r3", "Future Me", 1, "Do NOT buy the boat", "Yesterday", 1),
    row("r4", "Pizza Place", 4, "This is your ninth order today", "Yesterday"),
    row("r5", "Mom", 0, "Who is Biscuit and why is he calling", "Sunday", 0, "delivered"),
    row("r6", "Book Club", 5, "Nobody read it again 📚", "Sunday"),
    row("r7", "Houseplant", 6, "Water. Please.", "Saturday", 4),
    row("r8", "Dentist", 7, "We both know you skipped flossing", "Friday"),
  ],
  disclaimer: false,
  messages: [
    { id: "s1", type: "date", from: "me", text: "Today", status: "read" },
    say("s2", CONTACT_ID, "We need to talk about the sofa"),
    say("s3", "me", "Biscuit? You're a dog. How did you get a phone"),
    say("s4", CONTACT_ID, "Irrelevant. The sofa is gone"),
    say("s5", "me", "What do you mean GONE", {
      reply: { author: CONTACT_ID, kind: "text", text: "Irrelevant. The sofa is gone" },
    }),
    say("s6", CONTACT_ID, "I ate it 😂", { reaction: "😮" }),
    { id: "s7", type: "voice", from: CONTACT_ID, text: "", status: "read", duration: "0:13" },
    say("s8", "me", "I'm coming home"),
    say("s9", CONTACT_ID, "Bring snacks"),
  ],
};
