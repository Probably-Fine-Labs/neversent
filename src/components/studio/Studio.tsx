"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Download, Ellipsis, Eraser, FileText, LoaderCircle, Moon, Pencil, Redo2, RotateCcw, ShieldCheck, Smartphone, Sun, Undo2 } from "lucide-react";
import { ScaledDevice } from "@/components/device/ScaledDevice";
import { defaultProject } from "@/lib/defaults";
import { downloadBlob, renderPng } from "@/lib/export";
import { useProject } from "@/lib/store";
import { resolveTimes } from "@/lib/time";
import { DEVICE_SPEC, chatIdentity, type Device } from "@/lib/types";
import { MessagesPanel } from "./MessagesPanel";
import { PeoplePanel, PhonePanel, StylePanel } from "./SettingsPanels";
import { IconButton, Segmented } from "./ui";

const DEVICES = (Object.keys(DEVICE_SPEC) as Device[]).map((key) => [key, DEVICE_SPEC[key].label] as const);

const TABS = [
  ["messages", "Messages"],
  ["people", "People"],
  ["phone", "Screen"],
  ["style", "Style"],
] as const;
type Tab = (typeof TABS)[number][0];

const menuItem =
  "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-[15px] hover:bg-mist disabled:pointer-events-none disabled:opacity-40";

export function Studio() {
  const { project, edit, undo, redo, canUndo, canRedo, ready, saveFailed } = useProject();
  const [tab, setTab] = useState<Tab>("messages");
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState<"download" | "copy" | null>(null);
  const [toast, setToast] = useState<{ text: string; bad?: boolean } | null>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const device = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const spec = DEVICE_SPEC[project.device];
  const times = useMemo(() => resolveTimes(project.messages, project.timing), [project.messages, project.timing]);
  const onError = useCallback((text: string) => setToast({ text, bad: true }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.bad ? 6000 : 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setArea({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fitWidth = area.width / spec.width;
  const scale = area.width ? Math.min(1.1, project.fullLength ? fitWidth : Math.min(fitWidth, area.height / spec.height)) : 0.5;

  // Scrolling over the preview scrolls the fake chat. React's onWheel is passive, so attach it by hand.
  useEffect(() => {
    const el = stage.current;
    if (!el || project.fullLength || !maxScroll) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // Browser zoom.
      e.preventDefault();
      edit(
        (p) => {
          const next = Math.round(Math.max(0, Math.min(maxScroll, Math.min(p.scroll, maxScroll) - e.deltaY / scale)));
          return next === p.scroll ? p : { ...p, scroll: next };
        },
        { silent: true },
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [edit, maxScroll, project.fullLength, scale]);

  // The same on touch screens: drag the preview to scroll the fake chat.
  const drag = useRef<{ y: number; from: number } | null>(null);
  const canDrag = !project.fullLength && maxScroll > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.closest("textarea, select, input:not([type=range]):not([type=checkbox]):not([type=radio])");
      if (typing || !(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) undo();
      else if (key === "y" || (key === "z" && e.shiftKey)) redo();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  const save = async (kind: "download" | "copy") => {
    const node = device.current;
    if (!node || busy) return;
    setBusy(kind);
    try {
      if (kind === "copy") {
        if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
          throw new Error("This browser can't copy images. Use Download instead.");
        }
        // Passing the promise keeps Safari's click permission while the image renders.
        await navigator.clipboard.write([new ClipboardItem({ "image/png": renderPng(node, project.device) })]);
        setToast({ text: "Copied. Paste it anywhere." });
      } else {
        const blob = await renderPng(node, project.device);
        const slug = chatIdentity(project).name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
        downloadBlob(blob, `chat-${slug || "screenshot"}-${project.device}.png`);
        setToast({ text: "PNG downloaded." });
      }
    } catch (error) {
      console.error(error);
      onError(error instanceof Error && error.message ? error.message : "The image couldn't be created. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  const panelProps = { project, edit, onError };

  return (
    <div className="safe-area flex h-dvh flex-col overflow-hidden bg-white text-ink">
      <header className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-line px-3 py-2 sm:gap-x-4 sm:px-4 short:gap-x-2 short:py-1">
        <Link href="/" aria-label="Neversent home" className="flex min-h-10 items-center text-xl font-bold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG */}
          <img src="/icon.svg" alt="" className="size-8 sm:hidden short:block lg:short:hidden" />
          <span className="hidden sm:inline short:hidden lg:short:inline">Neversent</span>
        </Link>
        <div className="order-last w-full split:order-none split:w-auto keyboard:hidden">
          <Segmented
            label="Device"
            value={project.device}
            options={DEVICES}
            onChange={(next) => edit((p) => ({ ...p, device: next, scroll: 0 }))}
          />
        </div>
        <div className="ml-auto flex items-center gap-0.5">
          <IconButton
            label={project.theme === "dark" ? "Switch screenshot to light mode" : "Switch screenshot to dark mode"}
            onClick={() => edit((p) => ({ ...p, theme: p.theme === "dark" ? "light" : "dark" }))}
          >
            {project.theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
          </IconButton>
          <IconButton label="Undo" disabled={!canUndo} onClick={undo}>
            <Undo2 size={18} />
          </IconButton>
          <IconButton label="Redo" disabled={!canRedo} onClick={redo}>
            <Redo2 size={18} />
          </IconButton>
          <IconButton label="Copy image" disabled={busy !== null} onClick={() => save("copy")}>
            {busy === "copy" ? <LoaderCircle size={18} className="animate-spin" /> : <Copy size={18} />}
          </IconButton>
          <button
            type="button"
            disabled={busy !== null || !ready}
            onClick={() => save("download")}
            className="ml-1 flex h-10 items-center gap-2 rounded-lg bg-sun px-3 font-semibold sm:ml-2 sm:px-4 short:px-3 whitespace-nowrap hover:bg-sun-deep disabled:opacity-60"
          >
            {busy === "download" ? <LoaderCircle size={18} className="animate-spin" /> : <Download size={18} />}
            <span>
              <span className="max-lg:sr-only">Download </span>PNG
            </span>
          </button>
        </div>
      </header>

      {/* On small screens both panes share one grid cell, with the editor covering the preview.
          The preview stays rendered because its text has to be measurable and exportable. */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] split:grid-cols-[clamp(20rem,38vw,27.5rem)_minmax(0,1fr)]">
        <div
          inert={!ready}
          className={`z-10 col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col bg-white split:border-r split:border-line ${
            view === "preview" ? "invisible split:visible" : ""
          }`}
        >
          <div className="flex items-center border-b border-line px-1 sm:px-3">
            <nav aria-label="Editor sections" className="flex min-w-0 flex-1">
              {TABS.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-current={tab === key ? "page" : undefined}
                  onClick={() => setTab(key)}
                  className="min-h-11 border-b-[3px] border-transparent px-2 text-[15px] sm:px-2.5 short:min-h-10 font-medium text-muted hover:text-ink aria-[current]:border-ink aria-[current]:text-ink"
                >
                  {label}
                </button>
              ))}
            </nav>
            <button
              ref={menuButton}
              type="button"
              popoverTarget="editor-menu"
              aria-label="More options"
              title="More options"
              className="grid size-10 shrink-0 place-items-center rounded-lg hover:bg-mist"
            >
              <Ellipsis size={19} />
            </button>
            <div
              ref={menu}
              id="editor-menu"
              popover="auto"
              onBeforeToggle={() => {
                const box = menuButton.current?.getBoundingClientRect();
                if (!box || !menu.current) return;
                menu.current.style.top = `${box.bottom + 4}px`;
                menu.current.style.maxHeight = `calc(100dvh - ${box.bottom + 12}px - env(safe-area-inset-bottom))`;
                menu.current.style.left = `${Math.max(8, box.right - 232)}px`;
              }}
              className="fixed m-0 w-58 overflow-y-auto rounded-xl border border-line bg-white p-1.5 text-ink shadow-lg"
            >
              <button
                type="button"
                disabled={!project.messages.length}
                className={menuItem}
                onClick={() => {
                  edit((p) => ({ ...p, messages: [], scroll: 0 }));
                  setSelected(null);
                  menu.current?.hidePopover();
                }}
              >
                <Eraser size={17} /> Clear all messages
              </button>
              <button
                type="button"
                className={menuItem}
                onClick={() => {
                  edit(() => defaultProject);
                  setSelected(null);
                  setToast({ text: "Everything was reset. Undo brings it back." });
                  menu.current?.hidePopover();
                }}
              >
                <RotateCcw size={16} /> Reset everything
              </button>
              <div className="mx-3 my-1.5 border-t border-line" />
              {/* New tabs, so nobody loses their place or their undo history. */}
              <a href="/privacy" target="_blank" rel="noopener" className={menuItem}>
                <ShieldCheck size={17} /> Privacy
              </a>
              <a href="/terms" target="_blank" rel="noopener" className={menuItem}>
                <FileText size={17} /> Terms of use
              </a>
            </div>
          </div>
          {tab === "messages" ? (
            <MessagesPanel {...panelProps} times={times} selected={selected} onSelect={setSelected} />
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto">
              {tab === "people" && <PeoplePanel {...panelProps} />}
              {tab === "phone" && <PhonePanel {...panelProps} />}
              {tab === "style" && <StylePanel {...panelProps} />}
            </div>
          )}
        </div>

        <div className="col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col bg-stage split:col-start-2">
          <div className={`min-h-0 flex-1 p-4 lg:p-7 short:p-2 ${project.fullLength ? "overflow-y-auto" : "overflow-hidden"}`}>
            <div
              ref={stage}
              className={`flex justify-center ${project.fullLength ? "min-h-full items-start" : "h-full items-center"} ${canDrag ? "touch-pinch-zoom" : ""}`}
              onPointerDown={(e) => {
                if (canDrag && e.isPrimary && e.pointerType !== "mouse") {
                  drag.current = { y: e.clientY, from: Math.min(project.scroll, maxScroll) };
                }
              }}
              onPointerMove={(e) => {
                const start = drag.current;
                if (!start || !e.isPrimary) return;
                const scroll = Math.round(Math.max(0, Math.min(maxScroll, start.from + (e.clientY - start.y) / scale)));
                edit((p) => (p.scroll === scroll ? p : { ...p, scroll }), { silent: true });
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onClick={(e) => {
                const id = (e.target as HTMLElement).closest<HTMLElement>("[data-message]")?.dataset.message;
                if (!id) return;
                setSelected(id);
                setTab("messages");
                setView("edit");
              }}
            >
              <ScaledDevice
                project={project}
                scale={scale}
                deviceRef={device}
                onMaxScroll={setMaxScroll}
                radius={project.device === "web" ? 6 : 18}
                className={`shrink-0 cursor-pointer shadow-[0_12px_40px_rgba(23,22,28,.22)] transition-opacity ${ready && area.width ? "" : "opacity-0"}`}
              />
            </div>
          </div>
          <div className="flex min-h-14 flex-wrap items-center gap-x-5 whitespace-nowrap gap-y-1 border-t border-line bg-white px-3 py-2 text-sm sm:px-4 short:min-h-0 short:flex-nowrap short:py-1">
            <Segmented
              label="What to capture"
              value={project.fullLength ? "full" : "screen"}
              options={[["screen", "One screen"], ["full", "Full chat"]]}
              onChange={(value) => edit((p) => ({ ...p, fullLength: value === "full" }))}
            />
            {!project.fullLength && maxScroll > 0 && (
              <label className="flex min-w-40 flex-1 items-center gap-3 text-muted short:max-lg:hidden">
                Older
                <input
                  type="range"
                  aria-label="Scroll the chat"
                  className="min-w-0 max-w-64 flex-1 accent-ink pointer-coarse:h-9"
                  min={0}
                  max={maxScroll}
                  value={maxScroll - Math.min(project.scroll, maxScroll)}
                  onChange={(e) => {
                    const scroll = maxScroll - Number(e.target.value);
                    edit((p) => ({ ...p, scroll }), { silent: true });
                  }}
                />
                Newer
              </label>
            )}
            <span className={`ml-auto ${saveFailed ? "font-medium text-[#b3261e]" : "hidden whitespace-nowrap text-muted xl:block"}`}>
              {saveFailed ? "This browser isn't saving your draft" : project.fullLength ? `${spec.outWidth} px wide` : `${spec.outWidth} × ${spec.outHeight} px`}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-line p-2 split:hidden short:p-1 keyboard:hidden">
        <Segmented
          label="View"
          value={view}
          options={[
            ["edit", <span key="e" className="flex items-center gap-2"><Pencil size={15} /> Edit</span>],
            ["preview", <span key="p" className="flex items-center gap-2"><Smartphone size={15} /> Preview</span>],
          ]}
          onChange={setView}
        />
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 flex justify-center">
        {toast && (
          <div className={`flex items-center gap-2 rounded-lg px-4 py-2.5 font-medium text-white ${toast.bad ? "bg-[#b3261e]" : "bg-ink"}`}>
            {!toast.bad && <Check size={17} />}
            {toast.text}
          </div>
        )}
      </div>
    </div>
  );
}
