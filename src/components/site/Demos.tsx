"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScaledDevice } from "@/components/device/ScaledDevice";
import { CONTACT_ID, defaultProject } from "@/lib/defaults";
import { DEVICE_SPEC, type Device, type Message, type Project, type Theme } from "@/lib/types";

const ctaClass =
  "inline-flex h-13 items-center justify-center rounded-xl bg-ink px-7 text-lg font-semibold text-white hover:bg-[#34323e] short:h-11";

/** Widest a device can be while still fitting in a share of the screen's height. */
const fitHeight = (device: Device, share: number) =>
  `${((share * DEVICE_SPEC[device].width) / DEVICE_SPEC[device].height).toFixed(2)}svh`;

/** A device that fills the width of its container. The radius is in device points, so it scales too. */
function FluidDevice({ project, radius, className = "" }: { project: Project; radius: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const spec = DEVICE_SPEC[project.device];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={box}
      inert
      className={`overflow-hidden ${className}`}
      style={{
        aspectRatio: `${spec.width} / ${spec.height}`,
        borderRadius: `${(radius / spec.width) * 100}% / ${(radius / spec.height) * 100}%`,
      }}
    >
      {width > 0 && <ScaledDevice project={project} scale={width / spec.width} />}
    </div>
  );
}

const heroStart = defaultProject.messages.slice(0, 5);

export function HeroDemo() {
  const [line, setLine] = useState("I ate it 😂");
  const project: Project = {
    ...defaultProject,
    messages: [
      ...heroStart,
      { id: "hero-line", type: "text", from: CONTACT_ID, text: line || "…", status: "read" },
      { id: "hero-voice", type: "voice", from: CONTACT_ID, text: "", duration: "0:13", status: "read" },
      { id: "hero-end", type: "text", from: "me", text: "I'm coming home", status: "read", reaction: "😮" },
    ],
  };

  return (
    <div className="gutter mx-auto flex max-w-6xl flex-col gap-y-6 pt-4 pb-14 split:min-h-[min(calc(100svh-72px),800px)] split:flex-row split:items-center split:gap-x-12 split:pt-2 split:pb-8 short:items-start short:gap-x-8 short:pb-6 lg:gap-x-16">
      {/* On narrow screens the text box moves down beside the phone it changes. */}
      <div className="contents split:flex split:flex-1 split:flex-col split:gap-y-[clamp(0.75rem,3svh,1.75rem)]">
        <div>
          <h1 className="max-w-[11ch] text-[clamp(2.6rem,12vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance split:text-[clamp(1.75rem,min(7vw,10svh),6rem)] short:text-[1.6rem]">
            <span className="mb-[clamp(0.25rem,1.4svh,0.75rem)] block text-[clamp(0.95rem,2.6svh,1.25rem)] font-bold tracking-normal short:mb-0 short:text-[13px]">
              Fake WhatsApp chat generator
            </span>
            Chats that never happened
          </h1>
          <p className="mt-[clamp(0.6rem,2.5svh,1.5rem)] max-w-[50ch] text-lg leading-relaxed text-pretty lg:text-xl short:text-sm short:leading-snug">
            Make a fake WhatsApp chat to prank your friends. Write both sides, change every detail, and download a
            realistic screenshot.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 split:order-last short:order-none">
          <Link href="/create" className={ctaClass}>
            Make a screenshot
          </Link>
          <span>Free, with no sign-up.</span>
        </div>
        <label className="mt-4 block w-full max-w-md self-center split:mt-0 split:self-start">
          <span className="text-lg font-semibold">What did the dog say?</span>
          <input
            value={line}
            maxLength={140}
            onChange={(e) => setLine(e.target.value)}
            className="mt-2 w-full rounded-xl border-2 border-ink bg-white px-4 py-3 text-lg focus:outline-3 focus:outline-offset-2 focus:outline-ink"
          />
        </label>
      </div>
      {/* Sized by height as well as width, so the whole phone fits under the header. */}
      <div className="mx-auto w-[min(290px,100%)] shrink-0 split:w-[clamp(200px,calc((100svh-136px)*0.461+12px),min(350px,42vw))] lg:rotate-2">
        <div className="bg-ink p-[3.4%]" style={{ borderRadius: "16.6% / 7.9%" }}>
          <FluidDevice project={project} radius={55} />
        </div>
      </div>
    </div>
  );
}

const DEVICES = Object.keys(DEVICE_SPEC) as Device[];

const groupChat: Partial<Project> = {
  chat: { ...defaultProject.chat, kind: "group" },
  messages: [
    { id: "d1", type: "date", from: "me", text: "Today", status: "read" },
    { id: "d2", type: "text", from: CONTACT_ID, text: "I call this meeting to order", status: "read" },
    { id: "d3", type: "text", from: "g2", text: "Who gave the dog admin rights", status: "read", reaction: "😂", reactionCount: 3 },
    { id: "d4", type: "text", from: "me", text: "He asked nicely", status: "read" },
    {
      id: "d5",
      type: "text",
      from: "g3",
      text: "He can't even *type*",
      status: "read",
      reply: { author: "me", kind: "text", text: "He asked nicely" },
    },
    { id: "d6", type: "text", from: CONTACT_ID, text: "Item one: more walks. Item two: the cat has to go 🐈", status: "read" },
    { id: "d7", type: "text", from: "me", text: "Seconded", status: "delivered" },
  ],
};

function Picker<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className="min-h-11 rounded-full border-2 border-white/30 px-4 font-semibold sm:px-5 text-white hover:border-white aria-pressed:border-sun aria-pressed:bg-sun aria-pressed:text-ink"
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function DeviceDemo() {
  const [device, setDevice] = useState<Device>("web");
  const [theme, setTheme] = useState<Theme>("light");
  const phone = device === "iphone" || device === "android";
  const project: Project = { ...defaultProject, ...groupChat, device, theme, hour12: device === "android" };

  return (
    <>
      <div className="flex flex-wrap justify-between gap-4">
        <Picker label="Device" value={device} onChange={setDevice} options={DEVICES.map((d) => [d, DEVICE_SPEC[d].label] as const)} />
        <Picker label="Theme" value={theme} onChange={setTheme} options={[["light", "Light"], ["dark", "Dark"]]} />
      </div>
      {/* Laptop and tablet screens stay readable on a phone by scrolling sideways. */}
      <div
        tabIndex={0}
        role="region"
        aria-label={`${DEVICE_SPEC[device].label} example`}
        className="mt-8 flex items-center overflow-x-auto sm:min-h-[min(675px,80svh)]"
      >
        <div
          className="mx-auto shrink-0"
          style={{
            width: phone
              ? `clamp(230px, ${fitHeight(device, 80)}, 310px)`
              : `max(600px, min(100%, ${fitHeight(device, 80)}, 1080px))`,
          }}
        >
          <FluidDevice key={device} project={project} radius={phone ? 36 : 18} />
        </div>
      </div>
      {!phone && <p className="mt-3 text-white/75 sm:hidden">Swipe sideways to see the rest.</p>}
    </>
  );
}

const showcase: Message[] = [
  { id: "k1", type: "text", from: CONTACT_ID, text: "Exhibit A", status: "read", forwarded: true },
  { id: "k2", type: "sticker", from: CONTACT_ID, text: "", status: "read", images: ["/noto/1f6cb.png"], shareButton: true },
  { id: "k3", type: "call", from: "me", text: "No answer", status: "read", callVideo: true },
  { id: "k4", type: "deleted", from: CONTACT_ID, text: "", status: "read" },
  {
    id: "k5",
    type: "text",
    from: "me",
    text: "I saw that",
    status: "read",
    edited: true,
    reply: { author: CONTACT_ID, kind: "voice", text: "Voice message (0:13)" },
  },
  { id: "k6", type: "text", from: CONTACT_ID, text: "🐾", status: "read" },
];

export function MessageTypesDemo() {
  return (
    <div className="mx-auto max-w-full" style={{ width: `clamp(230px, ${fitHeight("iphone", 88)}, 340px)` }}>
      <FluidDevice project={{ ...defaultProject, theme: "light", messages: showcase }} radius={36} className="border border-line" />
    </div>
  );
}

export function CtaLink() {
  return (
    <Link href="/create" className={ctaClass}>
      Make a screenshot
    </Link>
  );
}
