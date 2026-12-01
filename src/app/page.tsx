import Link from "next/link";
import { CtaLink, DeviceDemo, HeroDemo, MessageTypesDemo } from "@/components/site/Demos";

const FEATURES = [
  ["Messages", "Text, photos, albums, stickers, voice messages, calls, view once photos and deleted messages."],
  ["Details", "Replies, reactions, forwarded and edited labels, stars, and all four tick states."],
  ["People", "One-to-one or group chats, each person with their own name, photo and colour."],
  ["Top of screen", "Clock, battery, charging, signal, Wi-Fi or 5G. On Web, the browser tabs and address."],
  ["Look", "Light or dark mode, your own wallpaper, bubble colours and text size."],
] as const;

const RULES = [
  ["Keep it between friends", "Pick people who will laugh when they find out, and tell them soon after."],
  ["Don't put real words in real mouths", "Never use this to impersonate, harass or embarrass someone."],
  ["Never pass it off as proof", "Not for scams, news, disputes, or anything involving money, work or the law."],
] as const;

const FAQ = [
  [
    "Do my photos or messages get uploaded?",
    "No. Everything is drawn in your browser, and your draft is saved only on this device. There's no account and no server storing your chats.",
  ],
  [
    "How do the message times work?",
    "Set the time of the first message. Three or four messages share that minute, then the clock moves forward by one. You can change both numbers, or set any message by hand and the rest will follow.",
  ],
  [
    "Can I capture a long conversation?",
    "Yes. Choose One screen for a normal screenshot and scroll to the part you want, or Full chat for one tall image of everything.",
  ],
  [
    "What size is the PNG?",
    "One screen matches a real device: 1179 × 2556 for iPhone, 1080 × 2400 for Android, 2360 × 1640 for iPad and 2880 × 1800 for Web.",
  ],
  [
    "Is there a watermark?",
    "Not unless you want one. The Style tab has a label that marks the image as a fake chat, which is a good idea if you're posting it publicly.",
  ],
  ["Is this connected to WhatsApp?", "No. Neversent is an independent tool. It can't read or send messages."],
] as const;

export default function Home() {
  return (
    <div className="bg-white text-ink">
      <div className="bg-sun pt-[env(safe-area-inset-top)]">
        <header className="mx-auto flex max-w-6xl items-center justify-between gutter min-h-18 short:min-h-12">
          <span className="text-2xl font-bold tracking-tight">Neversent</span>
          <nav className="flex items-center gap-6 font-medium *:items-center *:py-2.5">
            <a href="#features" className="hidden hover:underline sm:block">Features</a>
            <a href="#rules" className="hidden hover:underline sm:block">Prank rules</a>
            <a href="#faq" className="hidden hover:underline sm:block">FAQ</a>
            <Link href="/create" className="font-semibold underline underline-offset-4">Open the editor</Link>
          </nav>
        </header>
        <HeroDemo />
      </div>

      <main>
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl gutter py-16 sm:py-20 lg:py-24">
            <h2 className="max-w-[18ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              One chat, four kinds of screen
            </h2>
            <p className="mt-4 mb-10 max-w-[56ch] text-lg text-white/75">
              Switch devices whenever you like. Your chat stays the same, and the bubbles, icons and spacing change to
              match. Try it here.
            </p>
            <DeviceDemo />
          </div>
        </section>

        <section id="features" className="mx-auto grid max-w-6xl items-center gap-14 gutter py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div>
            <h2 className="max-w-[16ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              If it&apos;s on the screen, you can change it
            </h2>
            <dl className="mt-10">
              {FEATURES.map(([title, text]) => (
                <div key={title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <dt className="text-lg font-semibold">{title}</dt>
                  <dd className="text-lg leading-relaxed text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <MessageTypesDemo />
        </section>

        <section id="rules" className="bg-mist">
          <div className="mx-auto max-w-6xl gutter py-16 sm:py-20">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Prank rules</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {RULES.map(([title, text]) => (
                <div key={title}>
                  <h3 className="text-xl leading-snug font-semibold">{title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl gutter py-16 sm:py-20 lg:py-28">
          <h2 className="mb-8 text-4xl font-bold tracking-tight sm:text-5xl">Questions</h2>
          {FAQ.map(([question, answer]) => (
            <details key={question} className="group border-t border-line last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden className="text-2xl font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-lg leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </section>

        <section className="bg-sun">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 gutter py-14 sm:py-16">
            <h2 className="max-w-[16ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              Your dog has something to say
            </h2>
            <CtaLink />
          </div>
        </section>
      </main>

      <footer className="gutter mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-muted md:flex-row md:items-center">
        <p className="max-w-[70ch]">
          Neversent is made for jokes between friends. It isn&apos;t affiliated with or endorsed by WhatsApp, Meta,
          Apple or Google. Product names belong to their owners.
        </p>
        <a
          href="https://www.pflabs.in"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-[15px] whitespace-nowrap transition-colors hover:border-ink"
        >
          Made by
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            {/* Official Probably Fine Labs mark, as vector so it stays sharp. */}
            <svg viewBox="0 0 200 200" className="size-[18px]" aria-hidden>
              <circle
                cx="100"
                cy="100"
                r="74"
                fill="none"
                stroke="currentColor"
                strokeWidth="20"
                strokeDasharray="418 47"
                transform="rotate(-62 100 100)"
              />
            </svg>
            Probably Fine Labs
          </span>
        </a>
      </footer>
    </div>
  );
}
