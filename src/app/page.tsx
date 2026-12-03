import Link from "next/link";
import { CtaLink, DeviceDemo, HeroDemo, MessageTypesDemo } from "@/components/site/Demos";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SITE } from "@/lib/site";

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

const STEPS = [
  ["Write the chat", "Pick iPhone, Android, iPad or Web, then type both sides of the conversation. Add photos, stickers, voice notes, replies and reactions."],
  ["Make it look real", "Set the contact's name and photo, message times, ticks, battery, signal and wallpaper, in light or dark mode."],
  ["Download and share", "Save a full-size PNG or copy it, then send it to your friends. Tell them it was a joke afterwards."],
] as const;

const FAQ = [
  [
    "How do I make a fake WhatsApp chat?",
    "Open the editor, choose a phone, type the messages for each side, and download the screenshot. It takes about a minute, and you don't need an account or an app.",
  ],
  [
    "Is it free?",
    "Yes. Neversent is free, with no sign-up, no watermark and no limit on how many screenshots you make.",
  ],
  [
    "Does it work on iPhone and Android?",
    "Yes. You can use it in any modern browser on a phone, tablet or computer, and make screenshots that look like WhatsApp on iPhone, Android, iPad or WhatsApp Web.",
  ],
  [
    "Can I make a fake group chat?",
    "Yes. Switch the chat to a group, add members with their own names, photos and colours, and choose who sends each message.",
  ],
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
  [
    "Is it OK to use for pranks?",
    "Yes, for harmless jokes between friends. Never use a fake chat to deceive people for gain, harass anyone or pass it off as real evidence. Our terms of use explain the rules.",
  ],
] as const;

// Search engines read this. Everything in it is also visible on the page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern web browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: SITE.maker.name, url: SITE.maker.url },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <div className="bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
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

        <section id="how" className="mx-auto max-w-6xl gutter pb-16 sm:pb-20">
          <h2 className="max-w-[20ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
            How to make a fake WhatsApp chat
          </h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="grid size-11 place-items-center rounded-full bg-sun text-lg font-bold">{i + 1}</span>
                <h3 className="mt-4 text-xl leading-snug font-semibold">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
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
            <div>
              <h2 className="max-w-[16ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
                Your dog has something to say
              </h2>
              <p className="mt-3 max-w-[48ch] text-lg">
                Make a fake WhatsApp screenshot in a minute and pull off a fun prank on your friends.
              </p>
            </div>
            <CtaLink />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
