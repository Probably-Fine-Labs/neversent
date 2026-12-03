import type { Metadata, Viewport } from "next";
import { Gabarito, Inter, Noto_Sans_Malayalam, Roboto } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });

// Fonts for the fake screens. Apple's own font is used where the device has it.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], preload: false });
const malayalam = Noto_Sans_Malayalam({
  variable: "--font-malayalam",
  subsets: ["malayalam"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.title} | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  authors: [SITE.maker],
  creator: SITE.maker.name,
  publisher: SITE.maker.name,
  category: "entertainment",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Stop phones turning the example times and numbers into links.
  formatDetection: { telephone: false, date: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Draw behind the notch and home bar; globals.css keeps content clear of them.
  viewportFit: "cover",
  // Android: shrink the page when the keyboard opens so the message box stays visible.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth for links within a page, but instant when moving between pages.
      data-scroll-behavior="smooth"
      className={`${gabarito.variable} ${inter.variable} ${roboto.variable} ${malayalam.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
