"use client";

import { Plus, Trash2 } from "lucide-react";
import { newId } from "@/lib/defaults";
import type { Edit } from "@/lib/store";
import { COLOR_COUNT, getPalette, nameColor } from "@/lib/themes";
import type { ChatRow, Member, Network, Project } from "@/lib/types";
import {
  ColorField,
  Field,
  IconButton,
  PictureField,
  RangeField,
  Section,
  Segmented,
  SelectField,
  TextField,
  TimeField,
  Toggle,
  inputClass,
} from "./ui";

interface PanelProps {
  project: Project;
  edit: Edit;
  onError: (text: string) => void;
}

type ObjectKey = "status" | "chat" | "me" | "composer" | "web" | "wallpaper" | "colors" | "timing";

/** Returns a helper that merges changes into one section of the project. */
function setter<K extends ObjectKey>(edit: Edit, key: K) {
  return (change: Partial<Project[K]>) => edit((p) => ({ ...p, [key]: { ...p[key], ...change } }));
}

const addButton =
  "flex items-center justify-center gap-2 rounded-lg border border-dashed border-muted px-3 py-2.5 text-[15px] font-medium hover:border-ink";

function ColorDots({ project, value, onChange }: { project: Project; value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from({ length: COLOR_COUNT }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Name colour ${i + 1}`}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          className="size-8 rounded-full border-2 border-white pointer-coarse:size-9 outline-2 outline-transparent aria-pressed:outline-ink"
          style={{ background: nameColor(project.theme, i) }}
        />
      ))}
    </div>
  );
}

/* ---------- people ---------- */

export function PeoplePanel({ project, edit, onError }: PanelProps) {
  const { chat, me } = project;
  const setChat = setter(edit, "chat");
  const setMe = setter(edit, "me");
  const group = chat.kind === "group";
  const shown = group ? chat.members : chat.members.slice(0, 1);

  const patchMember = (id: string, change: Partial<Member>) =>
    edit((p) => ({
      ...p,
      chat: { ...p.chat, members: p.chat.members.map((m) => (m.id === id ? { ...m, ...change } : m)) },
    }));

  const removeMember = (id: string) =>
    edit((p) => {
      const members = p.chat.members.filter((m) => m.id !== id);
      const heir = members[0].id;
      return {
        ...p,
        chat: { ...p.chat, members },
        // Hand their messages to the first person so nothing is left without a sender.
        messages: p.messages.map((m) => ({
          ...m,
          from: m.from === id ? heir : m.from,
          reply: m.reply?.author === id ? { ...m.reply, author: heir } : m.reply,
        })),
      };
    });

  return (
    <>
      <Section title="Chat">
        <Segmented
          label="Chat type"
          value={chat.kind}
          options={[["direct", "One person"], ["group", "Group"]]}
          onChange={(kind) => setChat({ kind })}
        />
        {group && (
          <>
            <TextField label="Group name" value={chat.groupName} onChange={(groupName) => setChat({ groupName })} />
            <PictureField label="Group photo" round src={chat.groupAvatar} onChange={(groupAvatar) => setChat({ groupAvatar })} onError={onError} />
          </>
        )}
        <TextField
          label="Line under the name"
          value={chat.subtitle}
          placeholder={group ? "Lists the members when empty" : "online, typing…, last seen today at 13:20"}
          onChange={(subtitle) => setChat({ subtitle })}
        />
        <Toggle label="Disappearing messages badge" checked={chat.disappearing} onChange={(disappearing) => setChat({ disappearing })} />
      </Section>

      <Section title={group ? "Members" : "Contact"}>
        {shown.map((member) => (
          <div key={member.id} className="flex flex-col gap-3 border-b border-line pb-4 last:border-0 last:pb-0">
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <TextField label="Name or number" value={member.name} onChange={(name) => patchMember(member.id, { name })} />
              </div>
              {group && chat.members.length > 1 && (
                <IconButton label={`Remove ${member.name}`} onClick={() => removeMember(member.id)}>
                  <Trash2 size={17} />
                </IconButton>
              )}
            </div>
            <PictureField label="Profile photo" round src={member.avatar} onChange={(avatar) => patchMember(member.id, { avatar })} onError={onError} />
            <ColorDots project={project} value={member.color} onChange={(color) => patchMember(member.id, { color })} />
          </div>
        ))}
        {group && (
          <button
            type="button"
            className={addButton}
            onClick={() =>
              setChat({
                members: [
                  ...chat.members,
                  { id: newId(), name: `Person ${chat.members.length + 1}`, color: chat.members.length % COLOR_COUNT },
                ],
              })
            }
          >
            <Plus size={17} /> Add member
          </button>
        )}
      </Section>

      <Section title="You">
        <PictureField label="Your profile photo" round src={me.avatar} onChange={(avatar) => setMe({ avatar })} onError={onError} />
        <TextField label="Your name in the iPad sidebar" value={me.name} onChange={(name) => setMe({ name })} />
      </Section>
    </>
  );
}

/* ---------- phone ---------- */

const NETWORKS: readonly (readonly [Network, string])[] = [
  ["wifi", "Wi-Fi"],
  ["5G", "5G"],
  ["LTE", "LTE"],
  ["4G", "4G"],
  ["3G", "3G"],
  ["none", "Nothing"],
];

const STACKS: readonly (readonly [string, string])[] = [
  ["0", "3 to 4 messages (natural)"],
  ["1", "Every message"],
  ["2", "2 messages"],
  ["3", "3 messages"],
  ["4", "4 messages"],
  ["5", "5 messages"],
  ["8", "8 messages"],
];

export function PhonePanel({ project, edit, onError }: PanelProps) {
  const { status, device, timing, composer, chat, web } = project;
  const setStatus = setter(edit, "status");
  const setTiming = setter(edit, "timing");
  const setComposer = setter(edit, "composer");
  const setWeb = setter(edit, "web");
  const setChat = setter(edit, "chat");
  const phone = device === "iphone" || device === "android";

  const patchRow = (id: string, change: Partial<ChatRow>) =>
    edit((p) => ({ ...p, chatList: p.chatList.map((r) => (r.id === id ? { ...r, ...change } : r)) }));

  return (
    <>
      <Section title="Message times">
        <div className="grid grid-cols-2 gap-3">
          <TimeField label="First message" value={timing.start} onChange={(start) => setTiming({ start })} />
          <Field label="Then add (minutes)">
            <input
              type="number"
              min={0}
              max={720}
              className={inputClass}
              value={timing.step}
              onChange={(e) => setTiming({ step: Math.max(0, Math.min(720, Math.round(Number(e.target.value) || 0))) })}
            />
          </Field>
        </div>
        <SelectField
          label="Time moves on after"
          value={String(timing.stack)}
          options={STACKS}
          onChange={(value) => setTiming({ stack: Number(value) })}
        />
        <p className="text-[13px] leading-snug text-muted">
          Set a time on any single message and everything after it follows from there.
        </p>
        <Toggle label="12-hour clock (1:32 pm)" checked={project.hour12} onChange={(hour12) => edit((p) => ({ ...p, hour12 }))} />
        {project.messages.some((m) => m.time !== undefined) && (
          <button
            type="button"
            className="self-start text-sm font-medium underline underline-offset-2"
            onClick={() => edit((p) => ({ ...p, messages: p.messages.map((m) => ({ ...m, time: undefined })) }))}
          >
            Make every message time automatic
          </button>
        )}
      </Section>

      {device !== "web" && (
        <Section title="Status bar">
          <Toggle
            label="Clock matches the last message"
            checked={status.clockAuto}
            onChange={(clockAuto) => setStatus({ clockAuto })}
          />
          {!status.clockAuto && <TimeField label="Clock" value={status.clock} onChange={(clock) => setStatus({ clock })} />}
          {device === "ipad" && <TextField label="Date" value={status.date} onChange={(date) => setStatus({ date })} />}
          <RangeField label="Battery" min={1} max={100} value={status.battery} format={(v) => `${v}%`} onChange={(battery) => setStatus({ battery })} />
          <Toggle label="Show battery number" checked={status.showPercent} onChange={(showPercent) => setStatus({ showPercent })} />
          <Toggle label="Charging" checked={status.charging} onChange={(charging) => setStatus({ charging })} />
          <Toggle label="Low power mode" checked={status.lowPower} onChange={(lowPower) => setStatus({ lowPower })} />
          <SelectField label="Connection" value={status.network} options={NETWORKS} onChange={(network) => setStatus({ network })} />
          {phone && (
            <RangeField label="Signal" min={0} max={4} value={status.signal} format={(v) => `${v} of 4`} onChange={(signal) => setStatus({ signal })} />
          )}
          {device === "android" && (
            <>
              <TextField
                label="Network speed"
                value={status.netSpeed}
                placeholder="2.89 KB/s"
                hint="Leave empty to hide it."
                onChange={(netSpeed) => setStatus({ netSpeed })}
              />
              <Toggle label="Green privacy dot" checked={status.privacyDot} onChange={(privacyDot) => setStatus({ privacyDot })} />
            </>
          )}
          {device === "iphone" && (
            <Toggle label="Home indicator" checked={status.homeIndicator} onChange={(homeIndicator) => setStatus({ homeIndicator })} />
          )}
          {device === "ipad" && (
            <Toggle label="Rotation lock" checked={status.rotationLock} onChange={(rotationLock) => setStatus({ rotationLock })} />
          )}
        </Section>
      )}

      {device === "web" && (
        <>
          <Section title="Browser window">
            <Segmented
              label="Browser window"
              value={web.browser}
              options={[["windows", "Windows"], ["mac", "Mac"], ["none", "Hide"]]}
              onChange={(browser) => setWeb({ browser })}
            />
            {web.browser !== "none" && (
              <>
                <TextField
                  label="Chat tab title"
                  value={web.tabTitle}
                  placeholder="Automatic, e.g. (3) WhatsApp"
                  onChange={(tabTitle) => setWeb({ tabTitle })}
                />
                <TextField label="Address" value={web.url} onChange={(url) => setWeb({ url })} />
                <Field label="Other tabs" hint="One tab per line. Leave empty for a single tab.">
                  <textarea
                    className={`${inputClass} min-h-20 resize-y`}
                    rows={3}
                    value={web.tabs}
                    onChange={(e) => setWeb({ tabs: e.target.value })}
                  />
                </Field>
              </>
            )}
          </Section>
          <Section title="WhatsApp Web">
            <Toggle label="Green dots on Status and Channels" checked={web.dots} onChange={(dots) => setWeb({ dots })} />
            <Toggle label="Get WhatsApp for Windows strip" checked={web.banner} onChange={(banner) => setWeb({ banner })} />
          </Section>
        </>
      )}

      <Section title="Chat screen">
        {device === "iphone" && (
          <TextField
            label="Unread count on the back button"
            value={chat.backCount}
            placeholder="Empty hides it"
            onChange={(backCount) => setChat({ backCount })}
          />
        )}
        <TextField
          label="Unsent text in the message box"
          value={composer.draft}
          placeholder="Empty shows the normal box"
          onChange={(draft) => setComposer({ draft })}
        />
        {phone && (
          <Toggle label="Show the ₹ payment button" checked={composer.showPay} onChange={(showPay) => setComposer({ showPay })} />
        )}
        {device === "ipad" && (
          <Toggle label="Open the iPad sidebar" checked={project.sidebar} onChange={(sidebar) => edit((p) => ({ ...p, sidebar }))} />
        )}
      </Section>

      {!phone && (
        <Section title="Other chats in the list">
          {project.chatList.map((chatRow) => (
            <div key={chatRow.id} className="flex flex-col gap-3 border-b border-line pb-4 last:border-0 last:pb-0">
              <div className="flex items-end gap-2">
                <div className="min-w-0 flex-1">
                  <TextField label="Name" value={chatRow.name} onChange={(name) => patchRow(chatRow.id, { name })} />
                </div>
                <IconButton
                  label={`Remove ${chatRow.name}`}
                  onClick={() => edit((p) => ({ ...p, chatList: p.chatList.filter((r) => r.id !== chatRow.id) }))}
                >
                  <Trash2 size={17} />
                </IconButton>
              </div>
              <TextField label="Last message" value={chatRow.preview} onChange={(preview) => patchRow(chatRow.id, { preview })} />
              <div className="grid grid-cols-3 gap-3">
                <TextField label="When" value={chatRow.time} onChange={(time) => patchRow(chatRow.id, { time })} />
                <Field label="Unread">
                  <input
                    type="number"
                    min={0}
                    max={999}
                    className={inputClass}
                    value={chatRow.unread}
                    onChange={(e) => patchRow(chatRow.id, { unread: Math.max(0, Math.min(999, Math.round(Number(e.target.value) || 0))) })}
                  />
                </Field>
                <SelectField
                  label="Ticks"
                  value={chatRow.tick}
                  options={[["none", "None"], ["sent", "Sent"], ["delivered", "Delivered"], ["read", "Read"]]}
                  onChange={(tick) => patchRow(chatRow.id, { tick })}
                />
              </div>
              <PictureField label="Photo" round src={chatRow.avatar} maxSide={256} onChange={(avatar) => patchRow(chatRow.id, { avatar })} onError={onError} />
            </div>
          ))}
          <button
            type="button"
            className={addButton}
            onClick={() =>
              edit((p) => ({
                ...p,
                chatList: [
                  ...p.chatList,
                  { id: newId(), name: "New chat", color: p.chatList.length % COLOR_COUNT, preview: "Hello", time: "Yesterday", unread: 0, tick: "none" },
                ],
              }))
            }
          >
            <Plus size={17} /> Add chat
          </button>
        </Section>
      )}
    </>
  );
}

/* ---------- style ---------- */

export function StylePanel({ project, edit, onError }: PanelProps) {
  const { wallpaper, colors } = project;
  const setWallpaper = setter(edit, "wallpaper");
  const setColors = setter(edit, "colors");
  const base = getPalette(project.device, project.theme, { outgoing: "", incoming: "" });

  return (
    <>
      <Section title="Wallpaper">
        <Segmented
          label="Wallpaper type"
          value={wallpaper.mode}
          options={[["default", "Default"], ["plain", "Colour"], ["image", "Photo"]]}
          onChange={(mode) => setWallpaper({ mode })}
        />
        {wallpaper.mode === "plain" && (
          <ColorField label="Wallpaper colour" value={wallpaper.color} fallback={base.chatBg} onChange={(color) => setWallpaper({ color })} />
        )}
        {wallpaper.mode === "image" && (
          <>
            <PictureField label="Wallpaper photo" src={wallpaper.image} maxSide={2560} onChange={(image) => setWallpaper({ image })} onError={onError} />
            <RangeField label="Dim the photo" min={0} max={90} value={wallpaper.dim} format={(v) => `${v}%`} onChange={(dim) => setWallpaper({ dim })} />
          </>
        )}
      </Section>

      <Section title="Bubbles">
        <ColorField
          label="Your messages"
          value={colors.outgoing}
          fallback={base.out}
          onChange={(outgoing) => setColors({ outgoing })}
          onClear={() => setColors({ outgoing: "" })}
        />
        <ColorField
          label="Their messages"
          value={colors.incoming}
          fallback={base.in}
          onChange={(incoming) => setColors({ incoming })}
          onClear={() => setColors({ incoming: "" })}
        />
        <RangeField
          label="Text size"
          min={0.8}
          max={1.4}
          step={0.05}
          value={project.textScale}
          format={(v) => `${Math.round(v * 100)}%`}
          onChange={(textScale) => edit((p) => ({ ...p, textScale }))}
        />
      </Section>

      <Section title="Emoji">
        <Segmented
          label="Emoji style"
          value={project.emoji}
          options={[["auto", "Automatic"], ["noto", "Noto"], ["system", "This device's"]]}
          onChange={(emoji) => edit((p) => ({ ...p, emoji }))}
        />
        <p className="text-[13px] leading-snug text-muted">
          Automatic uses the built-in emoji on iPhone, iPad and Mac, and Noto on other devices.
        </p>
      </Section>

      <Section title="Label">
        <Toggle
          label="Stamp it as a fake chat"
          checked={project.disclaimer}
          onChange={(disclaimer) => edit((p) => ({ ...p, disclaimer }))}
        />
        <p className="text-[13px] leading-snug text-muted">
          Worth turning on when you post the joke publicly, where people may miss the context.
        </p>
      </Section>
    </>
  );
}
