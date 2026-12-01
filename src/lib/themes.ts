import type { Device, Theme } from "./types";

/** Colours sampled from real device screenshots where available. */
const dark = {
  chatBg: "#0a0a0a",
  bar: "#101010",
  text: "#ffffff",
  sub: "#8f9190",
  icon: "#ffffff",
  out: "#144d37",
  outText: "#fafafa",
  outMeta: "rgba(255,255,255,.62)",
  in: "#242626",
  inText: "#fafafa",
  inMeta: "rgba(255,255,255,.6)",
  quoteShade: "rgba(0,0,0,.2)",
  tick: "#53bdeb",
  chip: "#161717",
  chipText: "#f2f2f2",
  field: "#282828",
  fieldBorder: "#383838",
  placeholder: "#8f9190",
  mic: "#21c063",
  micIcon: "#0a0a0a",
  glass: "#131413",
  glassBorder: "#2c2e2d",
  float: "#242626",
  share: "#77797a",
  accent: "#21c063",
  link: "#53bdeb",
  card: "#242626",
  cardButton: "#3a3b3b",
  panel: "#0a0a0a",
  panelAlt: "#1f2320",
  selected: "#222222",
  divider: "#2a2a2c",
  voiceBar: "#7d8180",
  voiceDot: "#53bdeb",
  danger: "#f15c6d",
};

export type Palette = typeof dark;

const light: Palette = {
  chatBg: "#f4f1ec",
  bar: "#f3f0eb",
  text: "#0a0a0a",
  sub: "#646464",
  icon: "#0a0a0a",
  out: "#e0fcd6",
  outText: "#0a0a0a",
  outMeta: "rgba(0,0,0,.6)",
  in: "#ffffff",
  inText: "#0a0a0a",
  inMeta: "rgba(0,0,0,.6)",
  quoteShade: "rgba(0,0,0,.04)",
  tick: "#3478f6",
  chip: "#fefdfd",
  chipText: "#0a0a0a",
  field: "#ffffff",
  fieldBorder: "#c9c6c1",
  placeholder: "#767676",
  mic: "#50a768",
  micIcon: "#ffffff",
  glass: "#ffffff",
  glassBorder: "#d3d0cb",
  float: "#ffffff",
  share: "#bdbdbb",
  accent: "#1b8748",
  link: "#1264c8",
  card: "#ffffff",
  cardButton: "#f1efec",
  panel: "#ffffff",
  panelAlt: "#f3f2ef",
  selected: "#eeedeb",
  divider: "#dedcd8",
  voiceBar: "#b1b1b1",
  voiceDot: "#64a1f4",
  danger: "#d7263d",
};

const overrides: Record<Device, Record<Theme, Partial<Palette>>> = {
  iphone: { dark: {}, light: {} },
  ipad: {
    dark: { glass: "#2a2a2a", glassBorder: "#454746", field: "#262727", fieldBorder: "#454746" },
    light: { bar: "#f4f1ec" },
  },
  android: {
    dark: {
      chatBg: "#0b1014",
      bar: "#0b1014",
      sub: "#8d9599",
      in: "#1f272a",
      chip: "#13181c",
      field: "#1f272a",
      fieldBorder: "#1f272a",
      placeholder: "#8d9599",
      icon: "#f7f8fa",
      float: "#1f272a",
      share: "#13181c",
      card: "#13181c",
      cardButton: "#1f272a",
    },
    light: {
      chatBg: "#f5f1eb",
      bar: "#ffffff",
      out: "#d8fdd2",
      tick: "#007bfc",
      fieldBorder: "#ffffff",
      mic: "#1daa61",
      share: "#ffffff",
    },
  },
  web: {
    dark: {
      chatBg: "#161717",
      bar: "#161717",
      sub: "#a0a1a1",
      fieldBorder: "#242626",
      field: "#242626",
      panel: "#161717",
      panelAlt: "#1d1f1f",
      selected: "#2e2f2f",
      divider: "#2e2f2f",
      chip: "#1d1f1f",
      chipText: "#a0a1a1",
      link: "#21c063",
      share: "#242626",
    },
    light: {
      chatBg: "#f5f1eb",
      bar: "#ffffff",
      out: "#d9fdd3",
      tick: "#007bfc",
      fieldBorder: "#ffffff",
      mic: "#1daa61",
      panelAlt: "#f7f5f3",
      selected: "#f6f5f4",
      divider: "#dedcda",
      chipText: "#646464",
      link: "#1b8748",
      share: "#ffffff",
    },
  },
};

/** Picks readable text for a custom bubble colour. */
export function isLightColor(hex: string) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!match) return false;
  const n = parseInt(match[1], 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.58;
}

export function getPalette(
  device: Device,
  theme: Theme,
  custom: { outgoing: string; incoming: string },
): Palette {
  const palette = { ...(theme === "dark" ? dark : light), ...overrides[device][theme] };
  if (custom.outgoing) {
    const base = isLightColor(custom.outgoing) ? light : dark;
    palette.out = custom.outgoing;
    palette.outText = base.outText;
    palette.outMeta = base.outMeta;
  }
  if (custom.incoming) {
    const base = isLightColor(custom.incoming) ? light : dark;
    palette.in = custom.incoming;
    palette.inText = base.inText;
    palette.inMeta = base.inMeta;
  }
  return palette;
}

const NAME_COLORS: Record<Theme, string[]> = {
  dark: ["#fa6b9b", "#a791ff", "#ffbc38", "#53bdeb", "#ff8f6b", "#42c7b8", "#7f9cf5", "#d88bf0"],
  light: ["#c33b66", "#5e47de", "#a35c00", "#0277b5", "#c4441c", "#0b7a6f", "#3752c9", "#9131b5"],
};

const AVATAR_BG: Record<Theme, string[]> = {
  dark: ["#41202e", "#242447", "#3a2c1c", "#173446", "#42241c", "#15392f", "#1f2a4a", "#38204a"],
  light: ["#ffdbe7", "#e4dfff", "#ffeccb", "#d3eefb", "#ffdfd4", "#cff3ee", "#dde4ff", "#f3dcfb"],
};

export const COLOR_COUNT = 8;
export const nameColor = (theme: Theme, i: number) => NAME_COLORS[theme][i % COLOR_COUNT];
export const avatarBg = (theme: Theme, i: number) => AVATAR_BG[theme][i % COLOR_COUNT];

/** "You" in a quoted reply. WhatsApp Web uses tan instead of green. */
export function selfColor(device: Device, theme: Theme) {
  if (device === "web") return theme === "light" ? "#855538" : "#dfa586";
  return theme === "light" ? "#1b8748" : "#25d366";
}
