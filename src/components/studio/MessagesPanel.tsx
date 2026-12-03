"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Ban,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  CircleDashed,
  Contact,
  Copy,
  ImageIcon,
  Info,
  Lock,
  Mic,
  Phone,
  Plus,
  SendHorizontal,
  Sticker,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { newId, newMessage } from "@/lib/defaults";
import type { Edit } from "@/lib/store";
import { formatTime } from "@/lib/time";
import {
  CENTERED,
  findMember,
  type Member,
  type Message,
  type MessageType,
  type Project,
  type Reply,
  type ReplyKind,
  type Tick,
} from "@/lib/types";
import { Chip, Field, FileButton, IconButton, PictureField, Segmented, SelectField, TextField, TimeField, inputClass } from "./ui";

const TYPE_LABEL: Record<MessageType, string> = {
  text: "Text",
  image: "Photo",
  sticker: "Sticker",
  voice: "Voice message",
  call: "Call",
  viewonce: "View once photo",
  deleted: "Deleted message",
  date: "Date label",
  system: "System notice",
  encryption: "Encryption notice",
  unread: "Unread label",
  card: "Unknown contact card",
};

const MORE: { type: MessageType; icon: LucideIcon }[] = [
  { type: "voice", icon: Mic },
  { type: "call", icon: Phone },
  { type: "viewonce", icon: CircleDashed },
  { type: "deleted", icon: Ban },
  { type: "date", icon: CalendarDays },
  { type: "unread", icon: ChevronDown },
  { type: "encryption", icon: Lock },
  { type: "system", icon: Info },
  { type: "card", icon: Contact },
];

const TICKS: readonly (readonly [Tick, string])[] = [
  ["read", "Read (blue ticks)"],
  ["delivered", "Delivered (two grey ticks)"],
  ["sent", "Sent (one tick)"],
  ["pending", "Sending (clock)"],
];

const REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

const REPLY_KINDS: readonly (readonly [ReplyKind, string])[] = [
  ["text", "Text"],
  ["photo", "Photo"],
  ["video", "Video"],
  ["voice", "Voice message"],
  ["sticker", "Sticker"],
];

const activeMembers = (project: Project): Member[] =>
  project.chat.kind === "group" ? project.chat.members : project.chat.members.slice(0, 1);

function senderOptions(project: Project) {
  return [["me", "Me"] as const, ...activeMembers(project).map((m) => [m.id, m.name || "Unnamed"] as const)];
}

function summary(message: Message) {
  const text = message.text.trim();
  if (message.type === "text") return text || "Empty message";
  if (message.type === "voice") return `Voice message, ${message.duration || "0:00"}`;
  return text ? `${TYPE_LABEL[message.type]}: ${text}` : TYPE_LABEL[message.type];
}

function quoteOf(message: Message): Reply {
  const kinds: Partial<Record<MessageType, ReplyKind>> = {
    image: "photo",
    viewonce: "photo",
    sticker: "sticker",
    voice: "voice",
  };
  const kind = kinds[message.type] ?? "text";
  return {
    author: message.from,
    kind,
    text:
      message.type === "voice"
        ? `Voice message (${message.duration || "0:00"})`
        : message.type === "viewonce"
          ? ""
          : message.text,
    thumb: message.type === "image" || message.type === "sticker" ? message.images?.[0] : undefined,
  };
}

/* ---------- one message ---------- */

function ReplyEditor({
  project,
  message,
  patch,
  onError,
}: {
  project: Project;
  message: Message;
  patch: (change: Partial<Message>) => void;
  onError: (text: string) => void;
}) {
  const index = project.messages.findIndex((m) => m.id === message.id);
  const earlier = project.messages.slice(0, index).filter((m) => !CENTERED.has(m.type)).reverse();
  const reply = message.reply;
  const change = (next: Partial<Reply>) => reply && patch({ reply: { ...reply, ...next } });

  if (!reply) {
    return (
      <Field label="Reply to">
        <select
          className={inputClass}
          value=""
          onChange={(e) => {
            if (e.target.value === "custom") {
              patch({ reply: { author: message.from === "me" ? activeMembers(project)[0].id : "me", kind: "text", text: "" } });
            } else {
              const target = earlier.find((m) => m.id === e.target.value);
              if (target) patch({ reply: quoteOf(target) });
            }
          }}
        >
          <option value="">Not a reply</option>
          <option value="custom">Write my own quote</option>
          {earlier.map((m) => (
            <option key={m.id} value={m.id}>
              {`${m.from === "me" ? "Me" : findMember(project, m.from).name}: ${summary(m).slice(0, 50)}`}
            </option>
          ))}
        </select>
      </Field>
    );
  }

  return (
    <div className="flex flex-col gap-3 border-l-4 border-sun pl-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Quoted message</span>
        <IconButton label="Remove quote" onClick={() => patch({ reply: undefined })}>
          <X size={17} />
        </IconButton>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <SelectField label="From" value={reply.author} options={senderOptions(project)} onChange={(author) => change({ author })} />
        <SelectField label="Kind" value={reply.kind} options={REPLY_KINDS} onChange={(kind) => change({ kind })} />
      </div>
      <TextField label="Quoted text" value={reply.text} onChange={(text) => change({ text })} />
      <PictureField label="Quote thumbnail" src={reply.thumb} maxSide={300} onChange={(thumb) => change({ thumb })} onError={onError} />
    </div>
  );
}

function MessageEditor({
  project,
  message,
  time,
  patch,
  onError,
}: {
  project: Project;
  message: Message;
  time: number;
  patch: (change: Partial<Message>) => void;
  onError: (text: string) => void;
}) {
  const { type } = message;
  const centered = CENTERED.has(type);
  const images = message.images ?? [];
  const media = type === "image" || type === "sticker";
  const canReply = type === "text" || type === "image" || type === "voice";
  const textLabel: Partial<Record<MessageType, string>> = {
    image: "Caption",
    call: "Status line",
    viewonce: "Label",
    deleted: "Custom wording",
    card: "Details",
    encryption: "Notice text",
  };

  return (
    <div className="flex flex-col gap-4 border-t border-line p-4">
      {media && (
        <div className="flex flex-wrap gap-2">
          {images.map((src, i) => (
            <div key={i} className="relative size-16 overflow-hidden rounded-lg border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
              <img src={src} alt="" className={`size-full ${type === "sticker" ? "object-contain" : "object-cover"}`} />
              <button
                type="button"
                aria-label={`Remove picture ${i + 1}`}
                className="absolute top-0.5 right-0.5 grid size-6 place-items-center rounded-full bg-ink text-white"
                onClick={() => {
                  const left = images.filter((_, n) => n !== i);
                  // The stored ratio described the first picture, so drop it if that one goes.
                  patch({ images: left, ...(i === 0 ? { ratio: undefined } : null) });
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
          <FileButton
            label={type === "sticker" ? "Replace sticker" : "Add photos to this message"}
            multiple={type === "image"}
            maxSide={type === "sticker" ? 800 : 1600}
            onError={onError}
            onLoad={(loaded) =>
              type === "sticker"
                ? patch({ images: [loaded[0].src] })
                : patch({
                    images: [...images, ...loaded.map((l) => l.src)],
                    ratio: images.length ? message.ratio : loaded[0].ratio,
                  })
            }
            className="grid size-16 place-items-center rounded-lg border border-dashed border-muted text-muted hover:border-ink hover:text-ink"
          >
            <Plus size={20} />
          </FileButton>
        </div>
      )}

      {type !== "sticker" && type !== "voice" && (
        <Field label={textLabel[type] ?? "Text"} hint={
            type === "text"
              ? "*bold*, _italic_, ~strike~ and ```mono``` all work."
              : type === "encryption"
                ? "A bold Learn more is added after it."
                : undefined
          }>
          <textarea
            className={`${inputClass} min-h-20 resize-y`}
            rows={2}
            value={message.text}
            placeholder={type === "deleted" ? "Leave empty for the usual wording" : undefined}
            onChange={(e) => patch({ text: e.target.value })}
          />
        </Field>
      )}

      {type === "voice" && (
        <TextField label="Length" value={message.duration ?? ""} placeholder="0:13" onChange={(duration) => patch({ duration })} />
      )}

      {!centered && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="From" value={message.from} options={senderOptions(project)} onChange={(from) => patch({ from })} />
            <TimeField label="Time" value={time} onChange={(value) => patch({ time: value })} />
          </div>
          {message.time !== undefined && (
            <button
              type="button"
              className="-mt-2 self-end text-sm font-medium underline underline-offset-2"
              onClick={() => patch({ time: undefined })}
            >
              Back to automatic time
            </button>
          )}
          {message.from === "me" && type !== "call" && type !== "deleted" && (
            <SelectField label="Ticks" value={message.status} options={TICKS} onChange={(status) => patch({ status })} />
          )}

          <div className="flex flex-wrap gap-2">
            {type === "call" && (
              <>
                <Chip active={Boolean(message.callVideo)} onClick={() => patch({ callVideo: !message.callVideo })}>Video call</Chip>
                <Chip active={Boolean(message.callMissed)} onClick={() => patch({ callMissed: !message.callMissed })}>Missed</Chip>
              </>
            )}
            {type === "voice" && (
              <Chip active={Boolean(message.played)} onClick={() => patch({ played: !message.played })}>Played</Chip>
            )}
            {type === "image" && (
              <Chip active={Boolean(message.hd)} onClick={() => patch({ hd: !message.hd })}>HD badge</Chip>
            )}
            {media && (
              <Chip active={Boolean(message.shareButton)} onClick={() => patch({ shareButton: !message.shareButton })}>Forward button</Chip>
            )}
            {canReply && (
              <Chip active={Boolean(message.forwarded)} onClick={() => patch({ forwarded: !message.forwarded })}>Forwarded</Chip>
            )}
            {(type === "text" || type === "image") && (
              <Chip active={Boolean(message.edited)} onClick={() => patch({ edited: !message.edited })}>Edited</Chip>
            )}
            <Chip active={Boolean(message.starred)} onClick={() => patch({ starred: !message.starred })}>Starred</Chip>
          </div>

          {type === "image" && images.length > 1 && (
            <Field label="Hidden photo count" hint="Shows +5 on the last photo, for example. Leave at 0 for automatic.">
              <input
                type="number"
                min={0}
                max={999}
                className={inputClass}
                value={message.extraCount ?? 0}
                onChange={(e) => patch({ extraCount: Math.max(0, Math.min(999, Math.round(Number(e.target.value) || 0))) })}
              />
            </Field>
          )}

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Reaction</span>
            <div className="flex flex-wrap items-center gap-1">
              {REACTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  aria-label={`React with ${emoji}`}
                  aria-pressed={message.reaction === emoji}
                  className="size-9 rounded-lg text-xl hover:bg-mist aria-pressed:bg-sun"
                  onClick={() => patch({ reaction: message.reaction === emoji ? undefined : emoji })}
                >
                  {emoji}
                </button>
              ))}
              <input
                aria-label="Custom reaction"
                placeholder="Other"
                className={`${inputClass} !w-20`}
                value={message.reaction ?? ""}
                onChange={(e) => patch({ reaction: e.target.value || undefined })}
              />
              {message.reaction && (
                <input
                  aria-label="Number of reactions"
                  title="Number of reactions"
                  type="number"
                  min={1}
                  max={999}
                  className={`${inputClass} !w-20`}
                  value={message.reactionCount ?? 1}
                  onChange={(e) => patch({ reactionCount: Math.max(1, Math.min(999, Math.round(Number(e.target.value) || 1))) })}
                />
              )}
            </div>
          </div>

          {canReply && <ReplyEditor project={project} message={message} patch={patch} onError={onError} />}
        </>
      )}
    </div>
  );
}

/* ---------- panel ---------- */

export function MessagesPanel({
  project,
  edit,
  times,
  selected,
  onSelect,
  onError,
}: {
  project: Project;
  edit: Edit;
  times: Map<string, number>;
  selected: string | null;
  onSelect: (id: string | null) => void;
  onError: (text: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const [chosenSender, setSender] = useState("me");
  const [more, setMore] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const senders = senderOptions(project);
  // The chosen person may have been removed, or the chat switched back to one-to-one.
  const sender = senders.some(([id]) => id === chosenSender) ? chosenSender : "me";
  const { messages } = project;

  useEffect(() => {
    if (selected) list.current?.querySelector(`[data-item="${selected}"]`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const scrollToEnd = () =>
    requestAnimationFrame(() => list.current?.scrollTo({ top: list.current.scrollHeight }));

  const add = (message: Message, open = false) => {
    // Jump back to the newest message so the addition is visible in the preview.
    edit((p) => ({ ...p, scroll: 0, messages: [...p.messages, message] }));
    if (open) onSelect(message.id);
    scrollToEnd();
  };

  const sendAs = (from: string) => {
    if (!draft.trim()) return;
    add(newMessage("text", from, { text: draft.trim() }));
    setDraft("");
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    const other = sender === "me" ? activeMembers(project)[0].id : "me";
    sendAs(e.ctrlKey || e.metaKey ? other : sender);
  };

  const patch = (id: string, change: Partial<Message>) =>
    edit((p) => ({ ...p, messages: p.messages.map((m) => (m.id === id ? { ...m, ...change } : m)) }));

  const move = (index: number, by: number) =>
    edit((p) => {
      const next = [...p.messages];
      const [item] = next.splice(index, 1);
      next.splice(index + by, 0, item);
      return { ...p, messages: next };
    });

  const tool = "grid size-10 shrink-0 place-items-center rounded-lg text-ink hover:bg-mist";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={list} className="min-h-0 flex-1 overflow-y-auto p-3">
        {messages.length === 0 && (
          <p className="px-4 py-12 text-center text-muted">
            No messages yet. Pick who&apos;s talking below and type the first line.
          </p>
        )}
        <ol className="flex flex-col gap-1.5">
          {messages.map((message, i) => {
            const open = selected === message.id;
            const centered = CENTERED.has(message.type);
            const mine = message.from === "me";
            const time = times.get(message.id);
            return (
              <li
                key={message.id}
                data-item={message.id}
                className={`overflow-hidden rounded-xl border bg-white ${open ? "border-ink" : "border-line"}`}
              >
                <div className="flex items-center pr-1">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => onSelect(open ? null : message.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pl-3.5 text-left"
                  >
                    <span
                      className={`w-16 shrink-0 truncate text-sm font-semibold ${
                        centered ? "text-muted" : mine ? "text-[#0d7a4c]" : "text-[#6a3fd1]"
                      }`}
                    >
                      {centered ? "Centre" : mine ? "Me" : findMember(project, message.from).name}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[15px]">{summary(message)}</span>
                    {time !== undefined && (
                      <span
                        className={`shrink-0 text-[13px] tabular-nums ${message.time !== undefined ? "font-semibold text-ink" : "text-muted"}`}
                        title={message.time !== undefined ? "Time set by hand" : "Automatic time"}
                      >
                        {formatTime(time, project.hour12)}
                      </span>
                    )}
                  </button>
                  <IconButton label={`Delete message ${i + 1}`} onClick={() => edit((p) => ({ ...p, messages: p.messages.filter((m) => m.id !== message.id) }))}>
                    <Trash2 size={16} />
                  </IconButton>
                </div>
                {open && (
                  <>
                    <div className="flex border-t border-line px-2 py-1">
                      <IconButton label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
                        <ChevronUp size={18} />
                      </IconButton>
                      <IconButton label="Move down" disabled={i === messages.length - 1} onClick={() => move(i, 1)}>
                        <ChevronDown size={18} />
                      </IconButton>
                      <IconButton
                        label="Duplicate"
                        onClick={() =>
                          edit((p) => ({ ...p, messages: p.messages.toSpliced(i + 1, 0, { ...message, id: newId(), time: undefined }) }))
                        }
                      >
                        <Copy size={16} />
                      </IconButton>
                      <IconButton
                        label="Insert a message below"
                        onClick={() => {
                          const next = newMessage("text", centered ? "me" : message.from);
                          edit((p) => ({ ...p, messages: p.messages.toSpliced(i + 1, 0, next) }));
                          onSelect(next.id);
                        }}
                      >
                        <Plus size={18} />
                      </IconButton>
                      <span className="ml-auto self-center pr-2 text-sm text-muted">{TYPE_LABEL[message.type]}</span>
                    </div>
                    <MessageEditor
                      project={project}
                      message={message}
                      time={time ?? 0}
                      patch={(change) => patch(message.id, change)}
                      onError={onError}
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* On short screens the box steps aside while a message is being edited,
          and the sender and buttons share one row. */}
      <div
        className={`flex flex-wrap gap-2.5 border-t border-line bg-white p-3 short:gap-1.5 short:p-1.5 ${
          selected ? "short:hidden" : ""
        }`}
      >
        {more && (
          <div className="grid max-h-[38dvh] w-full grid-cols-2 gap-1 overflow-y-auto">
            {MORE.map(({ type, icon: Icon }) => (
              <button
                key={type}
                type="button"
                className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-left text-[15px] leading-tight hover:bg-mist pointer-coarse:min-h-11"
                onClick={() => {
                  add(newMessage(type, sender), true);
                  setMore(false);
                }}
              >
                <Icon size={17} className="shrink-0" />
                {TYPE_LABEL[type]}
              </button>
            ))}
          </div>
        )}
        <div className="w-full min-w-0 short:w-auto short:flex-1">
          {senders.length <= 3 ? (
            <Segmented label="Who is sending" value={sender} options={senders} onChange={setSender} />
          ) : (
            <select aria-label="Who is sending" className={inputClass} value={sender} onChange={(e) => setSender(e.target.value)}>
              {senders.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="flex w-full items-end gap-1 rounded-xl border border-line p-1 focus-within:border-ink short:order-last short:p-0.5">
          <textarea
            aria-label="New message"
            enterKeyHint="send"
            value={draft}
            placeholder="Type a message"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            className="h-15 min-w-0 flex-1 resize-none px-2.5 py-1.5 text-base outline-none placeholder:text-muted short:h-10"
          />
          <button
            type="button"
            aria-label="Add message"
            disabled={!draft.trim()}
            onClick={() => sendAs(sender)}
            className="grid size-10 shrink-0 place-items-center rounded-lg bg-sun text-ink disabled:bg-mist disabled:text-muted"
          >
            <SendHorizontal size={19} />
          </button>
        </div>
        <div className="flex w-full items-center gap-1 short:w-auto short:gap-0">
          <FileButton
            label="Add photos"
            multiple
            className={tool}
            onError={onError}
            onLoad={(loaded) =>
              add(newMessage("image", sender, { images: loaded.map((l) => l.src), ratio: loaded[0].ratio }), true)
            }
          >
            <ImageIcon size={20} />
          </FileButton>
          <FileButton
            label="Add a sticker"
            maxSide={800}
            className={tool}
            onError={onError}
            onLoad={([image]) => add(newMessage("sticker", sender, { images: [image.src] }))}
          >
            <Sticker size={20} />
          </FileButton>
          <button
            type="button"
            aria-label="More types"
            aria-expanded={more}
            onClick={() => setMore(!more)}
            className="flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-3 text-[15px] short:px-0 font-medium hover:bg-mist"
          >
            {more ? <X size={18} /> : <Plus size={18} />}
            <span className="short:hidden">More types</span>
          </button>
          <span className="ml-auto hidden text-[13px] text-muted xl:pointer-fine:block short:hidden!">Ctrl+Enter replies as the other side</span>
        </div>
      </div>
    </div>
  );
}
