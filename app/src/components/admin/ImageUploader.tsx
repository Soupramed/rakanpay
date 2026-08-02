"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { publicMediaUrl } from "@/lib/supabase/media";

/** Kompres & konversi ke WebP di browser sebelum upload (optimasi gambar). */
async function toWebp(file: File, maxW = 1600, quality = 0.82): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxW / bitmap.width);
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no-canvas");
  ctx.drawImage(bitmap, 0, 0, w, h);
  return await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no-blob"))), "image/webp", quality),
  );
}

export function ImageUploader({
  value,
  onChange,
  folder,
  label = "Gambar",
}: {
  value: string | null;
  onChange: (path: string | null) => void;
  folder: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = publicMediaUrl(value);

  async function handleFile(file: File) {
    setError(null);
    if (!file.type.startsWith("image/")) return setError("File harus berupa gambar.");
    if (file.size > 8 * 1024 * 1024) return setError("Ukuran maksimal 8 MB.");
    setBusy(true);
    try {
      const blob = await toWebp(file);
      const supabase = createClient();
      const path = `${folder}/${crypto.randomUUID()}.webp`;
      const { error: upErr } = await supabase.storage
        .from(MEDIA_BUCKET)
        .upload(path, blob, { contentType: "image/webp", upsert: false });
      if (upErr) setError("Gagal mengunggah. Pastikan sudah login & Storage aktif.");
      else onChange(path);
    } catch {
      setError("Gagal memproses gambar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-body-sm font-medium text-ink">{label}</span>
      <div className="flex items-center gap-4">
        <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-surface-2">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <ImagePlus className="size-6 text-ink-muted" strokeWidth={1.5} aria-hidden />
          )}
          {busy ? (
            <span className="absolute inset-0 grid place-items-center bg-surface/70">
              <Loader2 className="size-5 animate-spin text-brand" aria-hidden />
            </span>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-3 py-1.5 text-body-sm font-medium text-ink transition-colors hover:border-brand/40 disabled:opacity-50"
            >
              <ImagePlus className="size-4" strokeWidth={1.75} aria-hidden />
              {url ? "Ganti" : "Unggah"}
            </button>
            {url ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => onChange(null)}
                className="inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-3 py-1.5 text-body-sm font-medium text-ink-muted transition-colors hover:text-danger disabled:opacity-50"
              >
                <X className="size-4" strokeWidth={1.75} aria-hidden />
                Hapus
              </button>
            ) : null}
          </div>
          <p className="text-caption text-ink-muted">JPG/PNG/WebP, dikompres otomatis ke WebP.</p>
          {error ? <p className="text-caption font-medium text-danger">{error}</p> : null}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleFile(f);
          e.target.value = "";
        }}
      />
    </div>
  );
}
