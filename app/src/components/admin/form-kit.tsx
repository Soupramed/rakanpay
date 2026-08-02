"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import { controlBase, Input, Textarea } from "@/components/ui/Input";
import { iconMap } from "@/lib/icons";
import type { IconKey } from "@/lib/site";
import { cn } from "@/lib/utils";

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function Labeled({
  label,
  htmlFor,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-body-sm font-medium text-ink">
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </label>
      {children}
      {hint ? <p className="text-caption text-ink-muted">{hint}</p> : null}
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[] | { value: string; label: string }[];
  hint?: string;
}) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <Labeled label={label} hint={hint}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(controlBase, "h-11")}
      >
        {opts.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Labeled>
  );
}

const ICON_KEYS = Object.keys(iconMap) as IconKey[];

export function IconField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: IconKey;
  onChange: (v: IconKey) => void;
}) {
  return (
    <Labeled label={label} hint="Ikon tampil bila gambar tidak diunggah.">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
          {(() => {
            const Icon = iconMap[value];
            return <Icon className="size-5" strokeWidth={1.75} aria-hidden />;
          })()}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as IconKey)}
          className={cn(controlBase, "h-11")}
        >
          {ICON_KEYS.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>
    </Labeled>
  );
}

/** Editor daftar teks — satu item per baris. */
export function LinesEditor({
  label,
  value,
  onChange,
  hint,
  placeholder,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
  placeholder?: string;
}) {
  const [text, setText] = useState(value.join("\n"));
  return (
    <Labeled label={label} hint={hint ?? "Satu item per baris."}>
      <Textarea
        value={text}
        placeholder={placeholder}
        onChange={(e) => {
          setText(e.target.value);
          onChange(
            e.target.value
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean),
          );
        }}
      />
    </Labeled>
  );
}

export type Pair = { a: string; b: string };

/** Editor daftar pasangan (mis. langkah: judul+deskripsi, highlight: label+nilai). */
export function PairEditor({
  label,
  items,
  onChange,
  aPlaceholder,
  bPlaceholder,
  addLabel = "Tambah baris",
  max = 8,
}: {
  label: string;
  items: Pair[];
  onChange: (v: Pair[]) => void;
  aPlaceholder: string;
  bPlaceholder: string;
  addLabel?: string;
  max?: number;
}) {
  function update(i: number, key: keyof Pair, val: string) {
    onChange(items.map((it, idx) => (idx === i ? { ...it, [key]: val } : it)));
  }
  return (
    <Labeled label={label}>
      <div className="flex flex-col gap-2.5">
        {items.map((it, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="grid flex-1 gap-2 sm:grid-cols-2">
              <Input value={it.a} placeholder={aPlaceholder} onChange={(e) => update(i, "a", e.target.value)} />
              <Input value={it.b} placeholder={bPlaceholder} onChange={(e) => update(i, "b", e.target.value)} />
            </div>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="mt-1.5 grid size-8 shrink-0 place-items-center rounded-btn border border-line text-ink-muted hover:text-danger"
              aria-label="Hapus baris"
            >
              <X className="size-4" strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        ))}
        {items.length < max ? (
          <button
            type="button"
            onClick={() => onChange([...items, { a: "", b: "" }])}
            className="inline-flex w-fit items-center gap-1.5 rounded-btn border border-dashed border-line px-3 py-1.5 text-body-sm font-medium text-ink-muted hover:text-ink"
          >
            <Plus className="size-4" strokeWidth={2} aria-hidden />
            {addLabel}
          </button>
        ) : null}
      </div>
    </Labeled>
  );
}
