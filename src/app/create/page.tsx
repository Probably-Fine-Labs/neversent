import type { Metadata } from "next";
import { Studio } from "@/components/studio/Studio";

const title = "Fake WhatsApp Chat Editor: Make a Prank Screenshot";
const description =
  "Type both sides of a fake WhatsApp conversation, change the names, times, ticks and battery, and download it as a realistic PNG screenshot. Free, in your browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/create" },
  openGraph: { url: "/create", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function CreatePage() {
  return <Studio />;
}
