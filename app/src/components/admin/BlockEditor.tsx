"use client";

import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import type { NewsBlock } from "@/lib/content";
import { Labeled } from "./form-kit";

const TYPE_LABEL: Record<NewsBlock["type"], string> = {
  p: "Paragraf",
  h2: "Subjudul",
  ul: "Daftar",
  quote: "Kutipan",
};

function newBlock(type: NewsBlock["type"]): NewsBlock {
  switch (type) {
    case "h2":
      return { type: "h2", text: "" };
    case "ul":
      return { type: "ul", items: [] };
    case "quote":
      return { type: "quote", text: "" };
    default:
      return { type: "p", text: "" };
  }
}

export function BlockEditor({
  value,
  onChange,
}: {
  value: NewsBlock[];
  onChange: (v: NewsBlock[]) => void;
}) {
  function set(i: number, block: NewsBlock) {
    onChange(value.map((b, idx) => (idx === i ? block : b)));
  }
  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <Labeled label="Isi konten">
      <div className="flex flex-col gap-3">
        {value.length === 0 ? (
          <p className="rounded-btn border border-dashed border-line px-3 py-4 text-center text-caption text-ink-muted">
            Belum ada isi. Tambahkan blok di bawah.
          </p>
        ) : null}

        {value.map((b, i) => (
          <div key={i} className="rounded-card border border-line bg-surface p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-caption font-semibold text-ink-muted">
                {TYPE_LABEL[b.type]}
              </span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => move(i, -1)} className="grid size-7 place-items-center rounded-btn text-ink-muted hover:text-ink" aria-label="Naik">
                  <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden />
                </button>
                <button type="button" onClick={() => move(i, 1)} className="grid size-7 place-items-center rounded-btn text-ink-muted hover:text-ink" aria-label="Turun">
                  <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden />
                </button>
                <button type="button" onClick={() => onChange(value.filter((_, idx) => idx !== i))} className="grid size-7 place-items-center rounded-btn text-ink-muted hover:text-danger" aria-label="Hapus blok">
                  <Trash2 className="size-4" strokeWidth={1.75} aria-hidden />
                </button>
              </div>
            </div>

            {b.type === "p" || b.type === "quote" ? (
              <Textarea
                value={b.text}
                placeholder={b.type === "quote" ? "Kalimat kutipan…" : "Tulis paragraf… (**tebal** didukung)"}
                onChange={(e) => set(i, { ...b, text: e.target.value })}
              />
            ) : null}
            {b.type === "quote" ? (
              <Input
                className="mt-2"
                value={b.cite ?? ""}
                placeholder="Sumber kutipan (opsional)"
                onChange={(e) => set(i, { ...b, cite: e.target.value })}
              />
            ) : null}
            {b.type === "h2" ? (
              <Input value={b.text} placeholder="Teks subjudul" onChange={(e) => set(i, { ...b, text: e.target.value })} />
            ) : null}
            {b.type === "ul" ? (
              <Textarea
                value={b.items.join("\n")}
                placeholder="Satu poin per baris"
                onChange={(e) => set(i, { ...b, items: e.target.value.split("\n") })}
              />
            ) : null}
          </div>
        ))}

        <div className="flex flex-wrap gap-2">
          {(["p", "h2", "ul", "quote"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange([...value, newBlock(t)])}
              className="rounded-btn border border-dashed border-line px-3 py-1.5 text-body-sm font-medium text-ink-muted hover:text-ink"
            >
              + {TYPE_LABEL[t]}
            </button>
          ))}
        </div>
      </div>
    </Labeled>
  );
}
