"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { createPromo, updatePromo } from "@/actions/promos";
import type { PromoRow } from "@/types/db";
import { ImageUploader } from "./ImageUploader";
import { Labeled, LinesEditor, SelectField, slugify } from "./form-kit";
import { SaveBar } from "./SaveBar";

const STATUS = [
  { value: "draft", label: "Draft (belum tampil)" },
  { value: "published", label: "Publish (tampil di publik)" },
];

export function PromoForm({ initial }: { initial?: PromoRow }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [description, setDescription] = useState(initial?.description ?? "");
  const [tag, setTag] = useState(initial?.tag ?? "");
  const [code, setCode] = useState(initial?.code ?? "");
  const [longDesc, setLongDesc] = useState(initial?.long_desc ?? "");
  const [mechanism, setMechanism] = useState<string[]>(initial?.mechanism ?? []);
  const [terms, setTerms] = useState<string[]>(initial?.terms ?? []);
  const [imagePath, setImagePath] = useState<string | null>(initial?.banner_path ?? null);
  const [startsAt, setStartsAt] = useState(initial?.starts_at ?? new Date().toISOString().slice(0, 10));
  const [endsAt, setEndsAt] = useState(initial?.ends_at ?? "");
  const [status, setStatus] = useState<string>(initial?.status ?? "draft");

  function submit() {
    setError(null);
    const input = {
      title: title.trim(),
      slug: slug.trim(),
      description: description.trim(),
      tag: tag.trim(),
      code: code.trim() || null,
      long_desc: longDesc.trim(),
      mechanism,
      terms,
      banner_path: imagePath,
      starts_at: startsAt,
      ends_at: endsAt || null,
      status: status as "draft" | "published",
    };
    startTransition(async () => {
      const res = initial ? await updatePromo(initial.id, input) : await createPromo(input);
      if (!res.ok) setError(res.error);
      else router.push("/admin/promo");
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Labeled label="Judul" required>
          <Input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
            placeholder="mis. Cashback 5% Token PLN"
          />
        </Labeled>
        <Labeled label="Slug" required hint="URL: /promo/slug">
          <Input value={slug} onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }} />
        </Labeled>
        <Labeled label="Kategori / tag" hint="mis. Listrik, Deposit, QRIS">
          <Input value={tag} onChange={(e) => setTag(e.target.value)} />
        </Labeled>
        <Labeled label="Kode promo (opsional)">
          <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="PLNHEMAT" />
        </Labeled>
      </div>

      <Labeled label="Deskripsi singkat" hint="Tampil di kartu promo.">
        <Input value={description} onChange={(e) => setDescription(e.target.value)} />
      </Labeled>
      <Labeled label="Deskripsi panjang">
        <Textarea value={longDesc} onChange={(e) => setLongDesc(e.target.value)} />
      </Labeled>

      <LinesEditor label="Cara ikut (mekanisme)" value={mechanism} onChange={setMechanism} placeholder={"Langkah pertama\nLangkah kedua"} />
      <LinesEditor label="Syarat & ketentuan" value={terms} onChange={setTerms} placeholder={"Ketentuan pertama\nKetentuan kedua"} />

      <ImageUploader value={imagePath} onChange={setImagePath} folder="promo" label="Banner promo (opsional)" />

      <div className="grid gap-6 sm:grid-cols-3">
        <Labeled label="Mulai" required>
          <Input type="date" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} />
        </Labeled>
        <Labeled label="Berakhir" hint="Kosong = tanpa batas.">
          <Input type="date" value={endsAt} onChange={(e) => setEndsAt(e.target.value)} />
        </Labeled>
        <SelectField label="Status" value={status} onChange={setStatus} options={STATUS} />
      </div>

      <SaveBar pending={pending} error={error} onSave={submit}>
        <Link href="/admin/promo" className="text-body-sm text-ink-muted hover:text-ink">
          Batal
        </Link>
      </SaveBar>
    </div>
  );
}
