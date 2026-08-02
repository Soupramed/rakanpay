"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Input } from "@/components/ui/Input";
import { productCategories, type ProductCategory } from "@/lib/content";
import type { IconKey } from "@/lib/site";
import { createProduct, updateProduct } from "@/actions/products";
import type { ProductRow } from "@/types/db";
import { ImageUploader } from "./ImageUploader";
import { IconField, Labeled, LinesEditor, PairEditor, SelectField, slugify, type Pair } from "./form-kit";
import { SaveBar } from "./SaveBar";

export function ProductForm({ initial }: { initial?: ProductRow }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [category, setCategory] = useState<string>(initial?.category ?? productCategories[0]);
  const [icon, setIcon] = useState<IconKey>(initial?.icon ?? "wallet");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [tagline, setTagline] = useState(initial?.tagline ?? "");
  const [features, setFeatures] = useState<string[]>(initial?.features ?? []);
  const [steps, setSteps] = useState<Pair[]>((initial?.steps ?? []).map((s) => ({ a: s.title, b: s.desc })));
  const [highlights, setHighlights] = useState<Pair[]>(
    (initial?.highlights ?? []).map((h) => ({ a: h.label, b: h.value })),
  );
  const [imagePath, setImagePath] = useState<string | null>(initial?.image_path ?? null);
  const [sortOrder, setSortOrder] = useState(initial?.sort_order ?? 0);
  const [isActive, setIsActive] = useState(initial?.is_active ?? true);

  function submit() {
    setError(null);
    const input = {
      title: title.trim(),
      slug: slug.trim(),
      category: category as ProductCategory,
      icon,
      excerpt: excerpt.trim(),
      tagline: tagline.trim(),
      features,
      steps: steps.map((p) => ({ title: p.a.trim(), desc: p.b.trim() })).filter((s) => s.title),
      highlights: highlights.map((p) => ({ label: p.a.trim(), value: p.b.trim() })).filter((h) => h.label && h.value),
      image_path: imagePath,
      sort_order: sortOrder,
      is_active: isActive,
    };
    startTransition(async () => {
      const res = initial ? await updateProduct(initial.id, input) : await createProduct(input);
      if (!res.ok) setError(res.error);
      else router.push("/admin/produk");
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
            placeholder="mis. QRIS Toko"
          />
        </Labeled>
        <Labeled label="Slug" required hint="URL: /produk/slug">
          <Input
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(slugify(e.target.value));
            }}
            placeholder="qris"
          />
        </Labeled>
        <SelectField label="Kategori" value={category} onChange={setCategory} options={productCategories} />
        <IconField label="Ikon" value={icon} onChange={setIcon} />
      </div>

      <Labeled label="Ringkasan" hint="Tampil di kartu produk.">
        <Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
      </Labeled>
      <Labeled label="Tagline / deskripsi" hint="Kalimat pembuka di halaman detail.">
        <Input value={tagline} onChange={(e) => setTagline(e.target.value)} />
      </Labeled>

      <LinesEditor label="Keunggulan" value={features} onChange={setFeatures} placeholder={"Poin keunggulan pertama\nPoin kedua"} />

      <PairEditor label="Cara pakai (langkah)" items={steps} onChange={setSteps} aPlaceholder="Judul langkah" bPlaceholder="Deskripsi langkah" addLabel="Tambah langkah" />
      <PairEditor label="Highlight" items={highlights} onChange={setHighlights} aPlaceholder="Label" bPlaceholder="Nilai" addLabel="Tambah highlight" max={6} />

      <ImageUploader value={imagePath} onChange={setImagePath} folder="produk" label="Gambar produk (opsional)" />

      <div className="grid gap-6 sm:grid-cols-2">
        <Labeled label="Urutan tampil" hint="Angka kecil tampil lebih dulu.">
          <Input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value) || 0)} />
        </Labeled>
        <label className="flex items-center gap-3 self-end pb-2.5 text-body-sm text-ink">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="size-4 accent-[var(--color-brand)]" />
          Aktif (tampil di publik)
        </label>
      </div>

      <SaveBar pending={pending} error={error} onSave={submit}>
        <Link href="/admin/produk" className="text-body-sm text-ink-muted hover:text-ink">
          Batal
        </Link>
      </SaveBar>
    </div>
  );
}
