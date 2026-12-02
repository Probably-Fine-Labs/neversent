import type { CSSProperties, ReactNode } from "react";
import type { Network, Tick } from "@/lib/types";

export interface IconProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
  weight?: number;
}

interface SvgProps extends IconProps {
  box?: number;
  fill?: boolean;
  children: ReactNode;
}

function Svg({ size = 24, color = "currentColor", style, box = 24, fill, weight = 1.7, children }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${box} ${box}`}
      fill={fill ? color : "none"}
      stroke={fill ? "none" : color}
      strokeWidth={fill ? undefined : weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", flexShrink: 0, ...style }}
      aria-hidden
    >
      {children}
    </svg>
  );
}

const HANDSET =
  "M6.2 2.9 4.1 4.2C2.9 5 2.5 6.4 2.9 7.9c.8 3 2.5 6 5 8.4 2.4 2.5 5.3 4.1 8.2 4.9 1.5.4 2.9 0 3.7-1.2l1.3-2.1c.5-.8.3-1.8-.5-2.3l-3.3-2.2c-.7-.5-1.6-.4-2.2.2l-1 1c-.4.4-1 .5-1.5.2-1.6-.9-3.1-2.4-4-4-.3-.5-.2-1.1.2-1.5l1-1c.6-.6.7-1.5.2-2.2L8.5 3.4c-.5-.8-1.5-1-2.3-.5Z";

export const VideoIcon = (p: IconProps) => (
  <Svg weight={1.6} {...p}>
    <rect x="1.2" y="4.8" width="15.2" height="14.4" rx="3.4" />
    <path d="m16.4 10.5 4.9-3.7c.6-.4 1.4 0 1.4.8v8.8c0 .8-.8 1.2-1.4.8l-4.9-3.7" />
  </Svg>
);
export const PhoneIcon = (p: IconProps) => (
  <Svg weight={1.6} {...p}>
    <path d={HANDSET} />
  </Svg>
);
export const AndroidVideoIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M3 5.2h13.6v13.6H3zM16.6 10.6 21 7.2v9.6l-4.4-3.4" strokeLinejoin="miter" />
    <path d="m17 11 3.6-2.8v7.6L17 13z" fill={p.color ?? "currentColor"} />
  </Svg>
);
export const ChevronLeft = (p: IconProps) => (
  <Svg weight={2.4} {...p}>
    <path d="m15.5 3.5-8 8.5 8 8.5" />
  </Svg>
);
export const ChevronDown = (p: IconProps) => (
  <Svg weight={2.2} {...p}>
    <path d="m5 8.5 7 7 7-7" />
  </Svg>
);
export const DoubleChevronDown = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="m6 5.5 6 6 6-6M6 12.5l6 6 6-6" />
  </Svg>
);
export const ArrowLeft = (p: IconProps) => (
  <Svg weight={2.2} {...p}>
    <path d="M20.5 12h-17M11 4.5 3.5 12l7.5 7.5" strokeLinecap="butt" strokeLinejoin="miter" />
  </Svg>
);
export const DotsVertical = (p: IconProps) => (
  <Svg fill {...p}>
    <circle cx="12" cy="4.6" r="2.1" />
    <circle cx="12" cy="12" r="2.1" />
    <circle cx="12" cy="19.4" r="2.1" />
  </Svg>
);
export const DotsHorizontal = (p: IconProps) => (
  <Svg fill {...p}>
    <circle cx="4.4" cy="12" r="2.1" />
    <circle cx="12" cy="12" r="2.1" />
    <circle cx="19.6" cy="12" r="2.1" />
  </Svg>
);
export const PlusIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M12 2v20M2 12h20" />
  </Svg>
);
export const StickerIcon = (p: IconProps) => (
  <Svg weight={1.9} {...p}>
    <path d="M22 12.5V9.4C22 4.6 19.4 2 14.6 2H9.4C4.6 2 2 4.6 2 9.4v5.2C2 19.4 4.6 22 9.4 22h3.1c.9 0 1.8-.4 2.4-1l6.1-6.1c.6-.6 1-1.5 1-2.4Z" />
    <path d="M13.4 21.6v-3c0-3.2 1.800-5 5-5h3.100" />
  </Svg>
);
export const StickerFaceIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    {/* The outline meets the fold at (21.5, 15), so no line sticks out past it. */}
    <path d="M21.500 15V9c0-4.500-2.500-7-7-7h-5C5 2 2.500 4.500 2.500 9v6c0 4.500 2.500 7 7 7h3z" />
    <path d="M12.500 22v-2.500c0-3 1.500-4.500 4.500-4.500h4.500M7 13c1 2.200 3 3.200 5 2.800M8.500 8.200v.6M15.500 8.200v.6" />
  </Svg>
);
export const RupeeIcon = (p: IconProps) => (
  <Svg weight={1.8} {...p}>
    <circle cx="12" cy="12" r="10.600" />
    <path d="M8.300 6.800h7.400M8.300 10h7.400M8.300 6.800h2.200c4.600 0 4.600 6.300 0 6.300H8.300l5.200 4.700" />
  </Svg>
);
export const CameraIcon = (p: IconProps) => (
  <Svg weight={1.700} {...p}>
    <path d="M7.300 4.900 8.200 3.500c.4-.7 1-1 1.800-1h4c.8 0 1.400.3 1.800 1l.9 1.400h3.100c1.700 0 2.900 1.200 2.900 2.900v10.800c0 1.700-1.200 2.900-2.900 2.900H4.200c-1.700 0-2.900-1.200-2.900-2.900V7.800c0-1.700 1.200-2.900 2.900-2.900z" />
    <circle cx="12" cy="12.900" r="4.600" />
    <circle cx="18.700" cy="8.600" r=".5" fill={p.color ?? "currentColor"} />
  </Svg>
);
export const PaperclipIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M17 6.500v10.700a5 5 0 0 1-10 0V5.600a3.300 3.300 0 0 1 6.600 0v10.800a1.700 1.700 0 0 1-3.400 0V6.500" />
  </Svg>
);
export const MicIcon = (p: IconProps) => (
  <Svg {...p} weight={2}>
    <rect x="8.300" y="2" width="7.400" height="13" rx="3.700" fill={p.color ?? "currentColor"} stroke="none" />
    <path d="M4.800 11.500c0 4 3.100 7 7.200 7s7.200-3 7.200-7M12 18.500V22" />
  </Svg>
);
export const SearchIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <circle cx="10.500" cy="10.500" r="7.500" />
    <path d="m16 16 5.500 5.500" />
  </Svg>
);
export const ArchiveIcon = (p: IconProps) => (
  <Svg weight={1.700} {...p}>
    <rect x="2" y="3" width="20" height="5" rx="1" />
    <path d="M3.500 8v11c0 1.200.8 2 2 2h13c1.200 0 2-.8 2-2V8M9 12.500h6" />
  </Svg>
);
export const StarIcon = (p: IconProps) => (
  <Svg weight={1.600} {...p}>
    <path d="m12 2.200 3 6.500 7.100.8-5.300 4.800 1.500 7-6.300-3.600-6.300 3.600 1.500-7L1.900 9.500 9 8.700z" />
  </Svg>
);
export const StarFilled = (p: IconProps) => (
  <Svg fill {...p}>
    <path d="m12 2.200 3 6.500 7.100.8-5.300 4.800 1.500 7-6.300-3.600-6.300 3.600 1.500-7L1.900 9.500 9 8.700z" />
  </Svg>
);
export const ChatsIcon = (p: IconProps) => (
  <Svg weight={1.600} {...p}>
    <path d="M8.800 4C4.600 4 1.500 6.900 1.500 10.600c0 1.800.7 3.300 1.900 4.500L2.500 18.500l3.800-1.600c.8.200 1.600.3 2.500.3 4.200 0 7.300-2.900 7.300-6.600S13 4 8.800 4Z" />
    <path d="M15.500 5.200c4 .2 7 2.900 7 6.400 0 1.700-.7 3.200-1.900 4.400l.9 3.500-3.800-1.600c-.8.200-1.600.3-2.500.3-1.500 0-2.900-.4-4-1" />
  </Svg>
);
export const StatusIcon = (p: IconProps) => (
  <Svg weight={1.600} {...p}>
    <circle cx="12" cy="12" r="6" />
    <path d="M7 3.300a10 10 0 0 1 10 0M20.800 7a10 10 0 0 1-.6 10.700M16 21.200a10 10 0 0 1-8.800-.4M3.500 17.300a10 10 0 0 1 0-10.500" />
  </Svg>
);
export const PeopleIcon = (p: IconProps) => (
  <Svg weight={1.600} {...p}>
    <circle cx="12" cy="8" r="3.300" />
    <path d="M5.800 19.500c0-3.600 2.600-5.800 6.200-5.800s6.200 2.200 6.200 5.800zM5 7.200a2.300 2.300 0 1 0 .3 4.400M19 7.200a2.300 2.300 0 1 1-.3 4.400M4 14.200c-1.700.5-2.800 1.800-2.800 3.800H4M20 14.200c1.700.5 2.800 1.800 2.800 3.800H20" />
  </Svg>
);
export const SidebarIcon = (p: IconProps) => (
  <Svg weight={1.800} {...p}>
    <rect x="1.500" y="4" width="21" height="16" rx="3" />
    <path d="M9 4v16M4.500 8h2M4.500 11h2M4.500 14h2" />
  </Svg>
);
export const TopbarIcon = (p: IconProps) => (
  <Svg weight={1.800} {...p}>
    <rect x="1.500" y="3.500" width="21" height="17" rx="3" />
    <path d="M8 7.500h8" />
  </Svg>
);
export const BlockIcon = (p: IconProps) => (
  <Svg weight={1.800} {...p}>
    <circle cx="12" cy="12" r="9.800" />
    <path d="m5.200 5.200 13.600 13.600" />
  </Svg>
);
export const InfoIcon = (p: IconProps) => (
  <Svg weight={1.900} {...p}>
    <circle cx="12" cy="12" r="9.800" />
    <path d="M10.500 11h1.800v5.500M10.300 16.500h4M12 7.300v.2" />
  </Svg>
);
export const AddPersonIcon = (p: IconProps) => (
  <Svg fill {...p}>
    <circle cx="9.500" cy="7" r="4.500" />
    <path d="M1 20c0-4.500 3.500-7 8.500-7 1.700 0 3.200.3 4.500.9a6 6 0 0 0-1.200 6.100z" />
    <path d="M18.500 13a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm.7 2.200v2.100h2.100v1.400h-2.100v2.100h-1.400v-2.100h-2.100v-1.400h2.100v-2.100z" />
  </Svg>
);
export const PersonGlyph = (p: IconProps) => (
  <Svg fill {...p}>
    <circle cx="12" cy="7.300" r="4.300" />
    <path d="M3.500 19.300c0-4.300 3.700-6.300 8.500-6.300s8.500 2 8.500 6.300c0 .9-.5 1.400-1.400 1.400H4.900c-.9 0-1.400-.5-1.400-1.400Z" />
  </Svg>
);
export const GroupGlyph = (p: IconProps) => (
  <Svg fill {...p}>
    <circle cx="8.500" cy="8" r="3.700" />
    <path d="M1 18.200C1 14.600 4.200 13 8.500 13s7.500 1.600 7.500 5.200c0 .8-.5 1.200-1.300 1.200H2.300c-.8 0-1.300-.4-1.300-1.200Z" />
    <path d="M15 11.700a3.700 3.700 0 0 0 0-7.400c-.5 0-1 .1-1.400.3a6 6 0 0 1 0 6.800c.4.2.9.300 1.400.300ZM16.300 13.200c1 1.200 1.700 2.700 1.700 5 0 .4-.1.800-.2 1.200h4c.8 0 1.200-.4 1.200-1.200 0-3.300-2.700-4.900-6.700-5Z" />
  </Svg>
);
export const ShareArrow = (p: IconProps) => (
  <Svg fill {...p}>
    <path d="M13.500 4.500c0-.9 1-1.300 1.700-.7l7.400 7c.5.500.5 1.200 0 1.700l-7.400 7c-.7.600-1.700.200-1.700-.700v-3.700c-5 0-8.600 1.300-11 4.600-.400.500-1.100.200-1-.400.700-6 4.500-10.200 12-11z" />
  </Svg>
);
export const DoubleArrow = (p: IconProps) => (
  <Svg weight={2.200} {...p}>
    <path d="M2.500 18.500V16c0-3.500 2-5.500 5.500-5.500h6.500M11 5.500l5 5-5 5M16.500 5.500l5 5-5 5" />
  </Svg>
);
export const ForwardedIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M3 18c.500-5.500 4-8.500 10-8.500h7M14.500 4l5.500 5.500L14.500 15" />
  </Svg>
);
export const ImageIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2.500" />
    <path d="m6 17 4-5 3 3.500 2-2.500 3.500 4z" fill={p.color ?? "currentColor"} />
  </Svg>
);
export const PlayIcon = (p: IconProps) => (
  <Svg fill {...p}>
    <path d="M5 3.600v16.800c0 1 1 1.600 1.900 1.100l14.400-8.400c.9-.5.9-1.700 0-2.200L6.900 2.500C6 2 5 2.600 5 3.600Z" />
  </Svg>
);
export const LockRotateIcon = (p: IconProps) => (
  <Svg weight={1.900} {...p}>
    <path d="M20.500 8.500a9.500 9.500 0 1 0 1 4M21.500 4v5h-5" />
    <rect x="8.500" y="11" width="7" height="5.500" rx="1" fill={p.color ?? "currentColor"} />
    <path d="M10 11V9.500a2 2 0 0 1 4 0V11" />
  </Svg>
);
export const TimerIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M12 2.500a9.500 9.500 0 0 0 0 19M12 12l4-4" />
    <path d="M12 2.500a9.500 9.500 0 0 1 0 19" strokeDasharray=".1 4.200" />
  </Svg>
);

/** View-once ring: solid on the left, dotted on the right. */
export function ViewOnceIcon({ size = 20, color = "currentColor", one = false }: IconProps & { one?: boolean }) {
  return (
    <Svg size={size} color={color} weight={2}>
      <path d="M12 2.500a9.500 9.500 0 0 0 0 19" />
      <path d="M12 2.500a9.500 9.500 0 0 1 0 19" strokeDasharray=".1 4.200" />
      {one && <path d="M10.500 9 12.500 7.800v8.400" />}
    </Svg>
  );
}

export function CallIcon({ size = 22, color, video, outgoing }: IconProps & { video?: boolean; outgoing: boolean }) {
  const arrow = outgoing ? "M14.500 9.500 21 3M16 3h5v5" : "M21 3l-6.500 6.500M14.500 4.500v5h5";
  if (video) {
    return (
      <svg width={size * 1.1} height={size * 1.1} viewBox="0 0 24 24" style={{ display: "block" }} aria-hidden>
        <path
          fillRule="evenodd"
          fill={color}
          d={
            outgoing
              ? "M4 5.500h10c1.700 0 2.800 1.100 2.800 2.800v7.400c0 1.700-1.100 2.800-2.800 2.800H4c-1.700 0-2.800-1.100-2.800-2.800V8.300C1.200 6.600 2.300 5.500 4 5.500ZM7.500 8v1.600h2.700l-4.800 4.800 1.200 1.200 4.800-4.800v2.700H13V8z"
              : "M4 5.500h10c1.700 0 2.800 1.100 2.800 2.800v7.400c0 1.700-1.100 2.800-2.800 2.800H4c-1.700 0-2.800-1.100-2.800-2.800V8.300C1.200 6.600 2.300 5.500 4 5.500ZM5.500 10.200v5.400H11V14H8.200l4.800-4.800L11.800 8 7 12.800v-2.600z"
          }
        />
        <path fill={color} d="m18 10.500 3.300-2.700c.6-.5 1.500-.1 1.500.7v7c0 .8-.9 1.200-1.500.7L18 13.500z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }} aria-hidden>
      <path d={HANDSET} fill={color} transform="translate(0 2) scale(.92)" />
      <path d={arrow} fill="none" stroke={color} strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TickIcon({ status, color, muted, width = 15.5 }: { status: Tick; color: string; muted: string; width?: number }) {
  if (status === "pending") {
    return (
      <Svg size={width * 0.8} color={muted} weight={2}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </Svg>
    );
  }
  const stroke = status === "read" ? color : muted;
  return (
    <svg
      width={width}
      height={width * 0.68}
      viewBox="0 0 22 15"
      fill="none"
      stroke={stroke}
      strokeWidth="1.900"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", flexShrink: 0 }}
      aria-hidden
    >
      {status === "sent" ? (
        <path d="m5 8.800 4 4.400L18.500 1.500" />
      ) : (
        <>
          <path d="m1.200 8.800 4 4.400L14.800 1.500" />
          <path d="m10.200 12 1.200 1.200L21 1.500" />
        </>
      )}
    </svg>
  );
}

export function SignalIcon({ level, color, device }: { level: number; color: string; device: "apple" | "android" }) {
  const apple = device === "apple";
  const bars = apple ? [5, 7.3, 9.800, 12.500] : [3, 5, 7, 9, 11];
  const w = apple ? 3.400 : 2.300;
  const gap = apple ? 1.900 : 1.300;
  const h = bars[bars.length - 1];
  const lit = apple ? level : Math.round((level / 4) * 5);
  return (
    <svg width={bars.length * (w + gap) - gap} height={h} style={{ display: "block" }} aria-hidden>
      {bars.map((b, i) => (
        <rect key={b} x={i * (w + gap)} y={h - b} width={w} height={b} rx={apple ? 1.100 : 0.700} fill={color} opacity={i < lit ? 1 : 0.3} />
      ))}
    </svg>
  );
}

export function NetworkBadge({ network, color, size }: { network: Network; color: string; size: number }) {
  if (network === "none") return null;
  if (network === "wifi") {
    return (
      <svg width={size * 1.1} height={size * 0.8} viewBox="0 0 22 16" fill={color} style={{ display: "block" }} aria-hidden>
        <path d="M11 3.200c3 0 5.800 1.200 7.900 3.200.2.200.500.200.700 0l1.600-1.600c.2-.2.200-.500 0-.700A14.800 14.800 0 0 0 11 0C7 0 3.500 1.600.8 4.100c-.2.200-.2.500 0 .7l1.600 1.600c.2.200.500.200.700 0A11.400 11.400 0 0 1 11 3.200Z" />
        <path d="M11 8.400c1.600 0 3.100.6 4.200 1.600.2.200.5.200.700 0l1.600-1.600c.2-.2.200-.5 0-.7a9.500 9.500 0 0 0-13 0c-.2.200-.2.500 0 .7L6.100 10c.200.200.500.200.700 0 1.100-1 2.600-1.600 4.200-1.600Z" />
        <path d="M14 12.200c.2-.2.200-.5 0-.7a4.500 4.500 0 0 0-6 0c-.2.200-.2.500 0 .7l2.600 2.700c.2.200.5.200.7 0z" />
      </svg>
    );
  }
  return <span style={{ fontSize: size, lineHeight: 1, fontWeight: 500 }}>{network}</span>;
}

export const Bolt = ({ size = 10, color }: IconProps) => (
  <Svg size={size} color={color} fill>
    <path d="M14 1 4 14h7l-2 9L20 9.500h-7.500z" />
  </Svg>
);

/* ---------- WhatsApp Web ---------- */

export const WebChatsIcon = ({ lines, ...p }: IconProps & { lines: string }) => (
  <Svg fill {...p}>
    <path d="M2 3.5h17.5C20.9 3.5 22 4.6 22 6v12c0 1.4-1.1 2.5-2.5 2.5h-13C5.1 20.5 4 19.4 4 18V7.5L1.400 4.700C1 4.200 1.300 3.500 2 3.500Z" />
    <path d="M9 9.800h8M9 14.200h5" stroke={lines} strokeWidth="1.9" strokeLinecap="round" />
  </Svg>
);
// Material Symbols "call" (Apache 2.0).
export const WebPhoneIcon = (p: IconProps) => (
  <Svg fill {...p}>
    <path d="M19.95 21q-3.125 0-6.175-1.362t-5.55-3.863-3.862-5.55T3 4.05q0-.45.3-.75t.75-.3H8.1q.35 0 .625.238t.325.562l.65 3.5q.05.4-.025.675T9.4 8.45L6.975 10.9q.5.925 1.187 1.787t1.513 1.663q.775.775 1.625 1.438T13.1 17l2.35-2.35q.225-.225.588-.337t.712-.063l3.45.7q.35.1.575.363T21 15.900v4.050q0 .450-.300.750t-.750.300M6.025 9l1.650-1.650L7.250 5H5.025q.125 1.025.350 2.025T6.025 9m8.950 8.950q.975.425 1.988.675T19 18.950v-2.200l-2.350-.475z" />
  </Svg>
);
export const ChannelsIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M12 2.5a9.5 9.5 0 1 1-4.7 17.800L2.800 21.300l.9-4.500A9.500 9.500 0 0 1 12 2.500Z" />
    <path d="M8.600 8.800a4.800 4.800 0 0 0 0 6.400M15.400 8.800a4.800 4.800 0 0 1 0 6.400" />
    <circle cx="12" cy="12" r=".7" fill={p.color ?? "currentColor"} />
  </Svg>
);
export const WebPeopleIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <circle cx="12" cy="8" r="2.5" />
    <path d="M7.200 17.500v-1c0-1.900 2-3.200 4.800-3.200s4.800 1.300 4.800 3.200v1z" />
    <g fill={p.color ?? "currentColor"} stroke="none">
      <circle cx="4.500" cy="9.800" r="2.500" />
      <circle cx="19.500" cy="9.800" r="2.500" />
      <path d="M5.200 13.500C2 13.500 0 14.600 0 16.600v1.900h5v-2c0-1.200.300-2.200.900-3zM18.800 13.500c3.200 0 5.200 1.100 5.200 3.100v1.900h-5v-2c0-1.200-.300-2.200-.900-3z" />
    </g>
  </Svg>
);
export const GalleryIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <rect x="6.500" y="1.500" width="16" height="16" rx="2" />
    <path d="M2 6v14c0 1.100.900 2 2 2h14" />
    <path d="m10 14 2.500-3.200 1.800 2.200 1.700-2 2.500 3z" fill={p.color ?? "currentColor"} strokeWidth="0.5" />
  </Svg>
);
export const WebArchiveIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <path d="M3 6.500 5 3h14l2 3.500V19c0 1.100-.900 2-2 2H5c-1.100 0-2-.900-2-2zM3.500 7h17M12 10.500v6M9 14l3 3 3-3" />
  </Svg>
);
export const ClockIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <circle cx="12" cy="12" r="9.500" />
    <path d="M12 6.500V12l3.500 3.500" />
  </Svg>
);
export const WebMicIcon = (p: IconProps) => (
  <Svg weight={2} {...p}>
    <rect x="9" y="2.500" width="6" height="11.500" rx="3" />
    <path d="M5.500 11.500c0 3.700 2.800 6.500 6.500 6.500s6.500-2.800 6.500-6.500M12 18v3.500" />
  </Svg>
);

const PETALS = ["#e05cf7", "#d94ff5", "#a855f7", "#6d5dfc", "#5f5bff", "#8b5cf6", "#dd62f0"];

/** Ring of petals for the assistant shortcut. */
export function AssistantIcon({ size = 30 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" style={{ display: "block" }} aria-hidden>
      {PETALS.map((color, i) => (
        <ellipse
          key={color}
          cx="15"
          cy="4.900"
          rx="3.200"
          ry="4.700"
          fill={color}
          transform={`rotate(${Math.round((i * 360) / PETALS.length)} 15 15) rotate(-32 15 4.900)`}
        />
      ))}
    </svg>
  );
}

/** Phone in a speech bubble, for the browser tab and desktop app strip. */
export const BubblePhoneIcon = ({ size = 24, color = "#ffffff" }: IconProps) => (
  <Svg size={size} color={color} weight={2}>
    <path d="M12 2.500a9.500 9.500 0 1 1-4.700 17.800L2.500 21.500l1.200-4.800A9.500 9.500 0 0 1 12 2.500Z" />
    <path d={HANDSET} fill={color} stroke="none" transform="translate(6.300 6.200) scale(.47)" />
  </Svg>
);

/* ---------- browser window ---------- */

export const BrowserIcon = ({ d, ...p }: IconProps & { d: string }) => (
  <Svg weight={1.8} {...p}>
    <path d={d} />
  </Svg>
);
