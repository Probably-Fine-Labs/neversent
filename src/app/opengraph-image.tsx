import { ImageResponse } from "next/og";

export const alt = "Neversent: make a fake WhatsApp chat to prank your friends";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bubble = (text: string, mine: boolean) => (
  <div
    style={{
      display: "flex",
      alignSelf: mine ? "flex-end" : "flex-start",
      maxWidth: 330,
      padding: "14px 20px",
      borderRadius: 22,
      background: mine ? "#144d37" : "#242626",
      color: "#fafafa",
      fontSize: 26,
      lineHeight: 1.3,
    }}
  >
    {text}
  </div>
);

/** The preview shown when someone shares a link on WhatsApp, X, Slack and so on. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffd43d", color: "#17161c", padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, paddingRight: 40 }}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>Neversent</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1, letterSpacing: -2, marginTop: 24 }}>
            Chats that never happened
          </div>
          <div style={{ display: "flex", fontSize: 32, lineHeight: 1.35, marginTop: 28 }}>
            Make a fake WhatsApp chat to prank your friends. Free, with no sign-up.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 12,
            width: 410,
            padding: 26,
            borderRadius: 48,
            border: "14px solid #17161c",
            background: "#0a0a0a",
          }}
        >
          {bubble("We need to talk about the sofa", false)}
          {bubble("Biscuit? You're a dog. How did you get a phone", true)}
          {bubble("Irrelevant. The sofa is gone", false)}
          {bubble("What do you mean GONE", true)}
        </div>
      </div>
    ),
    size,
  );
}
