import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home screen icon for iPhone and iPad, matching icon.svg. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffd43d" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M20 14h24a9 9 0 0 1 9 9v15a9 9 0 0 1-9 9H25l-12 8 2-10a9 9 0 0 1-4-7V23a9 9 0 0 1 9-9Z" fill="#17161c" />
          <path d="m25 24 14 14m0-14L25 38" stroke="#ffd43d" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
