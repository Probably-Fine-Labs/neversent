// Generates the seamless doodle wallpaper tiles (public/wallpaper/*.svg).
// Artwork is composed from Lucide icons (ISC licence) plus small filler marks.
// Run: node scripts/make-doodles.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const W = 410;
const H = 620;
const names = `cat dog bird fish rabbit turtle snail squirrel bug paw-print flower flower-2 clover tree-pine tree-palm
leaf sprout sun moon cloud cloud-rain snowflake rainbow umbrella mountain tent flame cake cake-slice pizza ice-cream-cone
ice-cream-bowl cookie croissant donut cherry apple banana grape carrot sandwich coffee cup-soda soup popcorn candy lollipop
egg-fried music guitar drum headphones mic radio camera clapperboard film gamepad-2 puzzle dices rocket plane
sailboat bike car bus train-front anchor compass map-pin globe key lock bell gift crown gem heart star
smile laugh ghost skull bot brain glasses watch shirt footprints scissors pencil brush palette book-open
lightbulb plug magnet hammer wrench trophy medal volleyball dumbbell ferris-wheel castle house lamp sofa
bath phone mail send calendar-days hourglass telescope microscope atom`.split(/\s+/);

let seed = 20261;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const bodies = [];
for (const n of names) {
  const path = `node_modules/lucide-static/icons/${n}.svg`;
  if (!existsSync(path)) continue;
  const svg = readFileSync(path, "utf8");
  bodies.push(svg.slice(svg.indexOf(">", svg.indexOf("<svg")) + 1, svg.lastIndexOf("</svg>")).replace(/\s+/g, " ").trim());
}

const placed = [];
const fits = (x, y, r) =>
  placed.every((p) => {
    const dx = Math.min(Math.abs(p.x - x), W - Math.abs(p.x - x));
    const dy = Math.min(Math.abs(p.y - y), H - Math.abs(p.y - y));
    return Math.hypot(dx, dy) > p.r + r;
  });
const place = (r, tries) => {
  for (let i = 0; i < tries; i++) {
    const x = rand() * W;
    const y = rand() * H;
    if (fits(x, y, r)) {
      placed.push({ x, y, r });
      return { x, y };
    }
  }
  return null;
};

const out = [];
// Repeat anything that crosses an edge on the opposite side so the tile is seamless.
const emit = (x, y, r, draw) => {
  for (const ox of [0, x < r ? W : x > W - r ? -W : null])
    for (const oy of [0, y < r ? H : y > H - r ? -H : null])
      if (ox !== null && oy !== null) out.push(draw(+(x + ox).toFixed(1), +(y + oy).toFixed(1)));
};

let index = 0;
for (const [size, count] of [[44, 26], [34, 44], [26, 60], [19, 60]]) {
  for (let i = 0; i < count; i++) {
    const r = size * 0.57;
    const spot = place(r, 500);
    if (!spot) break;
    const body = bodies[index++ % bodies.length];
    const angle = Math.round(rand() * 60 - 30);
    const s = +(size / 24).toFixed(2);
    const stroke = +(1.15 / s).toFixed(2);
    emit(spot.x, spot.y, size * 0.75, (x, y) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s}) translate(-12 -12)" stroke-width="${stroke}">${body}</g>`);
  }
}
for (let i = 0; i < 170; i++) {
  const spot = place(4, 300);
  if (!spot) break;
  const kind = Math.floor(rand() * 4);
  emit(spot.x, spot.y, 5, (x, y) =>
    kind < 2
      ? `<circle cx="${x}" cy="${y}" r="${kind ? 2.6 : 1.7}"/>`
      : kind === 2
        ? `<path d="M${x - 2.6} ${y}h5.2M${x} ${y - 2.6}v5.2"/>`
        : `<path d="M${x} ${y - 3.5}l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>`,
  );
}

const body = [...new Set(out)].join("");
mkdirSync("public/wallpaper", { recursive: true });
for (const [theme, color, opacity] of [["dark", "#ffffff", 0.1], ["light", "#8a6a3c", 0.17]]) {
  writeFileSync(
    `public/wallpaper/doodle-${theme}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g fill="none" stroke="${color}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}">${body}</g></svg>`,
  );
}
console.log(`icons: ${bodies.length}, shapes: ${out.length}, ${(body.length / 1024).toFixed(0)} KB`);
