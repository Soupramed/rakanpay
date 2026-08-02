"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Input } from "@/components/ui/Input";
import { newsCategories, type NewsBlock, type NewsCategory } from "@/lib/content";
import type { IconKey } from "@/lib/site";
import { createNews, updateNews } from "@/actions/news";
import type { NewsRow } from "@/types/db";
import { BlockEditor } from "./BlockEditor";
import { ImageUploader } from "./ImageUploader";
import { IconField, Labeled, SelectField, slugify } from "./form-kit";
import { SaveBar } from "./SaveBar";

const STATUS = [
  { value: "draft", label: "Draft (belum tampil)" },
  { value: "published", label: "Publish (tampil di publik)" },
];

/** Bersihkan blok kosong sebelum simpan. */
function cleanBlocks(blocks: NewsBlock[]): NewsBlock[] {
  return blocks
    .map((b) => {
      if (b.type === "ul") return { ...b, items: b.items.map((i) => i.trim()).filter(Boolean) };
      if (b.type === "quote") return { ...b, text: b.text.trim(), cite: b.cite?.trim() || undefined };
      return { ...b, text: b.text.trim() };
    })
    .filter((b) => (b.type === "ul" ? b.items.length > 0 : b.text.length > 0));
}

export function NewsForm({ initial }: { initial?: NewsRow }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [category, setCategory] = useState<string>(initial?.category ?? newsCategories[0]);
  const [cover, setCover] = useState<IconKey>(initial?.cover ?? "wallet");
  const [author, setAuthor] = useState(initial?.author ?? "Tim RakanPay");
  const [readMinutes, setReadMinutes] = useState(initial?.read_minutes ?? 3);
  const [imagePath, setImagePath] = useState<string | null>(initial?.thumbnail_path ?? null);
  const [content, setContent] = useState<NewsBlock[]>(initial?.content ?? []);
  const [status, setStatus] = useState<string>(initial?.status ?? "draft");
  const [publishedAt, setPublishedAt] = useState(initial?.published_at ? initial.published_at.slice(0, 10) : "");

  function submit() {
    setError(null);
    const input = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      category: category as NewsCategory,
      cover,
      author: author.trim() || "Tim RakanPay",
      read_minutes: readMinutes,
      content: cleanBlocks(content),
      thumbnail_path: imagePath,
      status: status as "draft" | "published",
      published_at: publishedAt || null,
    };
    startTransition(async () => {
      const res = initial ? await updateNews(initial.id, input) : await createNews(input);
      if (!res.ok) setError(res.error);
      else router.push("/admin/berita");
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
            placeholder="Judul berita"
          />
        </Labeled>
        <Labeled label="Slug" required hint="URL: /berita/slug">
          <Input value={slug} onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }} />
        </Labeled>
        <SelectField label="Kategori" value={category} onChange={setCategory} options={newsCategories} />
        <IconField label="Ikon sampul" value={cover} onChange={setCover} />
        <Labeled label="Penulis">
          <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </Labeled>
        <Labeled label="Estimasi baca (menit)">
          <Input type="number" value={readMinutes} onChange={(e) => setReadMinutes(Number(e.target.value) || 1)} />
        </Labeled>
      </div>

      <Labeled label="Ringkasan" hint="Tampil di kartu & meta.">
        <Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
      </Labeled>

      <ImageUploader value={imagePath} onChange={setImagePath} folder="berita" label="Thumbnail (opsional)" />

      <BlockEditor value={content} onChange={setContent} />

      <div className="grid gap-6 sm:grid-cols-2">
        <SelectField label="Status" value={status} onChange={setStatus} options={STATUS} />
        <Labeled label="Tanggal terbit" hint="Kosongkan untuk memakai waktu saat publish.">
          <Input type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} />
        </Labeled>
      </div>

      <SaveBar pending={pending} error={error} onSave={submit}>
        <Link href="/admin/berita" className="text-body-sm text-ink-muted hover:text-ink">
          Batal
        </Link>
      </SaveBar>
    </div>
  );
}
