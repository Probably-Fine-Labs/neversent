"use client";

import { useId, useRef, type ReactNode } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { loadImage, type LoadedImage } from "@/lib/images";
import { toInput, fromInput } from "@/lib/time";

// Text is 16px or larger because iOS zooms the page when a smaller field is focused.
export const inputClass =
  "h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-5 py-5 last:border-b-0">
      <h2 className="mb-3.5 text-[17px] font-semibold text-ink">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="text-[13px] leading-snug text-muted">{hint}</span>}
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input className={inputClass} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
}) {
  return (
    <Field label={label}>
      <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function TimeField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        type="time"
        className={inputClass}
        value={toInput(value)}
        onChange={(e) => {
          const next = fromInput(e.target.value);
          if (next !== null) onChange(next);
        }}
      />
    </Field>
  );
}

export function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  format = String,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format?: (value: number) => string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex justify-between text-sm font-medium text-ink">
        {label}
        <span className="tabular-nums text-muted">{format(value)}</span>
      </span>
      <input
        type="range"
        className="w-full accent-ink pointer-coarse:h-8"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="relative flex min-h-8 cursor-pointer items-center justify-between gap-4 text-[15px] text-ink pointer-coarse:min-h-11">
      {label}
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className="relative h-6 w-10 shrink-0 rounded-full bg-[#c9c6d3] transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-ink peer-checked:after:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink"
      />
    </label>
  );
}

/** Small on/off button for per-message options. */
export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm transition-colors pointer-coarse:min-h-10 ${
        active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, ReactNode])[];
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className="flex min-w-0 rounded-lg bg-mist p-1">
      {options.map(([key, text]) => (
        <label
          key={key}
          className="relative flex min-w-0 flex-auto cursor-pointer items-center justify-center rounded-md px-2 py-1.5 text-sm pointer-coarse:min-h-9 sm:px-3 font-medium whitespace-nowrap text-muted hover:text-ink has-checked:bg-white has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-ink"
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={value === key}
            onChange={() => onChange(key)}
          />
          <span className="truncate">{text}</span>
        </label>
      ))}
    </div>
  );
}

export function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 shrink-0 place-items-center rounded-lg text-ink transition-colors hover:bg-mist pointer-coarse:size-10 disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

export function FileButton({
  children,
  label,
  multiple = false,
  maxSide,
  onLoad,
  onError,
  className,
}: {
  children: ReactNode;
  label: string;
  multiple?: boolean;
  maxSide?: number;
  onLoad: (images: LoadedImage[]) => void;
  onError: (message: string) => void;
  className?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" title={label} aria-label={label} className={className} onClick={() => input.current?.click()}>
        {children}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple={multiple}
        hidden
        data-upload={label}
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (!files.length) return;
          const results = await Promise.allSettled(files.map((file) => loadImage(file, maxSide)));
          const loaded = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
          const failed = results.find((r) => r.status === "rejected");
          if (failed) onError(failed.reason instanceof Error ? failed.reason.message : "That image couldn't be opened.");
          if (loaded.length) onLoad(loaded);
        }}
      />
    </>
  );
}

/** Upload, preview and remove one picture. */
export function PictureField({
  label,
  src,
  round = false,
  maxSide = 512,
  onChange,
  onError,
}: {
  label: string;
  src?: string;
  round?: boolean;
  maxSide?: number;
  onChange: (src: string | undefined) => void;
  onError: (message: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <FileButton
        label={label}
        maxSide={maxSide}
        onLoad={([image]) => onChange(image.src)}
        onError={onError}
        className={`grid size-12 shrink-0 place-items-center overflow-hidden border border-dashed border-muted bg-white text-muted hover:border-ink hover:text-ink ${
          round ? "rounded-full" : "rounded-lg"
        }`}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- local data URL
          <img src={src} alt="" className="size-full object-cover" />
        ) : (
          <ImagePlus size={19} />
        )}
      </FileButton>
      <span className="text-[15px] text-ink">{label}</span>
      {src && (
        <span className="ml-auto">
          <IconButton label={`Remove ${label.toLowerCase()}`} onClick={() => onChange(undefined)}>
            <Trash2 size={17} />
          </IconButton>
        </span>
      )}
    </div>
  );
}

export function ColorField({
  label,
  value,
  fallback,
  onChange,
  onClear,
}: {
  label: string;
  value: string;
  fallback: string;
  onChange: (value: string) => void;
  onClear?: () => void;
}) {
  return (
    <div className="flex min-h-9 items-center justify-between gap-3">
      <label className="flex flex-1 cursor-pointer items-center gap-3 text-[15px] text-ink">
        <input
          type="color"
          value={value || fallback}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-12 shrink-0 cursor-pointer rounded-lg border border-line bg-white p-1"
        />
        {label}
      </label>
      {value && onClear && (
        <button type="button" onClick={onClear} className="text-sm font-medium text-ink underline underline-offset-2">
          Use default
        </button>
      )}
    </div>
  );
}
