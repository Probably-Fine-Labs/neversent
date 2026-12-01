import type { Metadata } from "next";
import { Studio } from "@/components/studio/Studio";

export const metadata: Metadata = {
  title: "Create a fake chat",
  description: "Write the chat, change every detail and download it as a PNG.",
};

export default function CreatePage() {
  return <Studio />;
}
