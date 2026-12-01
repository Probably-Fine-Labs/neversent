# Neversent

A fake WhatsApp-style chat screenshot maker for pranks. Built with Next.js and Tailwind CSS.

- `/` is the product page
- `/create` is the editor

Everything runs in the browser. Drafts, including uploaded photos, are saved in IndexedDB and never uploaded.

## Run it

```bash
pnpm install
pnpm dev
```

`pnpm dev` and `pnpm build` first copy the emoji images into `public/emoji` (not committed).

## Where things are

| Path | What it does |
| --- | --- |
| `src/lib/types.ts` | The project data model and each device's screen and PNG size |
| `src/lib/themes.ts` | Colours for each device in light and dark mode |
| `src/lib/time.ts` | Automatic message times |
| `src/lib/export.ts` | PNG export |
| `src/lib/store.ts` | Saving, undo and redo |
| `src/components/device/metrics.ts` | Sizes and spacing for each device |
| `src/components/device/Shells.tsx` | iPhone, Android and iPad screens |
| `src/components/device/WebShell.tsx` | WhatsApp Web and the browser window |
| `src/components/device/Messages.tsx` | Every kind of message |
| `src/components/device/FitText.tsx` | Bubble width and time placement |
| `src/components/studio/` | The editor |
| `scripts/make-doodles.mjs` | Regenerates the wallpaper (`pnpm doodles`) |

`ui_samples/` holds private reference screenshots. Git ignores it, and the app doesn't use it.

## Before going public

- **Emoji:** the images come from `emoji-datasource-apple`. Apple owns the artwork, so check the licensing or switch to another emoji set.
- **Trademarks:** the iPad and Web screens show the WhatsApp name. Neversent isn't affiliated with WhatsApp or Meta.
- **Wallpaper:** the doodles are an original pattern made from Lucide icons (ISC licence).
