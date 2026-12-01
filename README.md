# Neversent

**Chats that never happened.** Neversent makes WhatsApp-style chat screenshots for pranks between friends. Write both sides, change the details and download a full-size PNG.

There's no sign-up, and your chats and photos stay in your browser.

## Features

- **Four kinds of screen:** iPhone, Android, iPad and WhatsApp Web, in light or dark mode. Web can include a browser window with Windows or Mac buttons.
- **Messages:** text, photos, albums, stickers, voice messages, calls, view once photos and deleted messages, plus date, unread and system labels.
- **Message details:** replies, reactions, ticks, and forwarded, edited and starred labels.
- **People:** one-to-one or group chats, with a name, photo and colour for each person.
- **Automatic times:** a few messages share each minute, then the clock moves on. Set any time by hand and the later automatic times follow it.
- **Status bar:** clock, battery, charging, signal and network, depending on the device.
- **Style:** wallpaper, bubble colours, text size and an optional "fake chat" stamp.
- **Emoji:** built-in emoji on iPhone, iPad and Mac, and [Noto](https://github.com/googlefonts/noto-emoji) on other devices. You can change this in the Style tab.
- **Export:** download or copy one screen at the sizes below, or the full chat as one tall image.
- **Editing:** undo, redo and autosave, on phones, tablets and computers.

| Screen | PNG size |
| --- | --- |
| iPhone | 1179 × 2556 |
| Android | 1080 × 2400 |
| iPad | 2360 × 1640 |
| Web | 2880 × 1800 |

## Getting started

You'll need [Node.js](https://nodejs.org) 20.9 or later and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Probably-Fine-Labs/neversent.git
cd neversent
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000) for the product page, or [localhost:3000/create](http://localhost:3000/create) for the editor.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Creates a production build |
| `pnpm start` | Runs the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm typecheck` | Checks types (run `pnpm dev` or `pnpm build` once first) |
| `pnpm doodles` | Regenerates the default wallpaper |

`pnpm dev` and `pnpm build` also copy the Noto emoji images into `public/noto`, which isn't committed.

## How it works

Neversent is built with Next.js, React, TypeScript and Tailwind CSS. Each screen is drawn with HTML and SVG at the device's own size, then turned into a PNG in the browser. Drafts and uploaded photos are saved on your device with IndexedDB.

| Path | What it does |
| --- | --- |
| `src/app/` | Product, editor, privacy and terms pages, plus global styles |
| `src/components/site/` | Product page demos, shared footer, and privacy and terms layout |
| `src/components/studio/` | The editor |
| `src/components/device/Shells.tsx` | iPhone, Android and iPad screens |
| `src/components/device/WebShell.tsx` | WhatsApp Web and the browser window |
| `src/components/device/Messages.tsx` | Every kind of message |
| `src/components/device/FitText.tsx` | Bubble width and time placement |
| `src/components/device/metrics.ts` | Sizes and spacing for each device |
| `src/lib/types.ts` | Project data and PNG sizes |
| `src/lib/themes.ts` | Colours for each device in light and dark mode |
| `src/lib/time.ts` | Automatic message times |
| `src/lib/store.ts` | Autosave, undo and redo |
| `src/lib/export.ts` | PNG export |

## Prank rules

- **Keep it between friends.** Pick people who will laugh when they find out, and tell them soon after.
- **Don't put real words in real mouths.** Never use Neversent to impersonate, harass or embarrass someone.
- **Never pass it off as proof.** That includes scams, news, disputes, and anything involving money, work or the law.

Posting a joke publicly? Turn on the "fake chat" stamp in the **Style** tab.

## Licence

Neversent's code is available under the [MIT License](LICENSE). Third-party software and artwork, including Noto Emoji, keep their own licences. The MIT License doesn't cover other companies' names, trademarks or designs.

## Credits and trademarks

- **Wallpaper:** the default is an original pattern made with [Lucide](https://lucide.dev) icons (ISC licence).
- **Emoji:** the included pictures are from [Noto Emoji](https://github.com/googlefonts/noto-emoji) by Google. See the [licence notices](public/licenses/noto-emoji.txt).

Neversent isn't affiliated with or endorsed by WhatsApp, Meta, Apple or Google. Product names, trademarks and third-party artwork belong to their owners.

---

Made by [Probably Fine Labs](https://www.pflabs.in)
