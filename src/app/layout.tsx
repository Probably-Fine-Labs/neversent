import type { Metadata, Viewport } from "next";
import { Gabarito, Inter, Noto_Sans_Malayalam, Roboto } from "next/font/google";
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
  title: {
    default: "Neversent: fake WhatsApp chat maker",
    template: "%s | Neversent",
  },
  description:
    "Make WhatsApp-style chat screenshots for pranks. iPhone, Android, iPad and Web, in light or dark mode. Change every detail and download a PNG.",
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
