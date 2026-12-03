/** One place for the details search engines and link previews use. */
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://neversent.pflabs.in").replace(/\/$/, ""),
  name: "Neversent",
  title: "Fake WhatsApp Chat Generator: Free Prank Screenshot Maker",
  description:
    "Make a fake WhatsApp chat to prank your friends. Write both sides, add photos, stickers and voice notes, and download a realistic iPhone, Android, iPad or Web screenshot. Free, with no sign-up.",
  maker: { name: "Probably Fine Labs", url: "https://www.pflabs.in" },
  // Search engines mostly ignore the keywords tag. It's kept short and honest, and the
  // same words appear naturally in titles, headings and page text, which is what matters.
  keywords: [
    "fake WhatsApp chat",
    "fake WhatsApp chat generator",
    "WhatsApp screenshot maker",
    "fake chat screenshot maker",
    "fake text message generator",
    "prank chat generator",
    "online prank",
    "prank your friends",
    "fun prank",
  ],
};
