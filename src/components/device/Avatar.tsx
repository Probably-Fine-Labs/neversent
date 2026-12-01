"use client";

import { avatarBg, nameColor } from "@/lib/themes";
import { useDevice } from "./context";
import { GroupGlyph, PersonGlyph } from "./icons";

export function Avatar({
  src,
  color,
  size,
  group = false,
}: {
  src?: string;
  color: number;
  size: number;
  group?: boolean;
}) {
  const { project } = useDevice();
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- must stay a plain <img> for PNG export
      <img
        src={src}
        alt=""
        draggable={false}
        style={{ width: size, height: size, maxWidth: "none", borderRadius: "50%", objectFit: "cover", flexShrink: 0, display: "block" }}
      />
    );
  }
  const Glyph = group ? GroupGlyph : PersonGlyph;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background: avatarBg(project.theme, color),
      }}
    >
      <Glyph size={size * (group ? 0.56 : 0.46)} color={nameColor(project.theme, color)} />
    </div>
  );
}
