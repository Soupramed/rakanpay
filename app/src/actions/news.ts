"use server";

import { revalidatePath } from "next/cache";
import { newsSchema, type NewsInput } from "@/lib/validators/content";
import { requireUser, humanizeDbError, type ActionResult } from "./guard";

function revalidateNews(slug?: string) {
  revalidatePath("/");
  revalidatePath("/berita");
  if (slug) revalidatePath(`/berita/${slug}`);
}

/** Tentukan published_at: published tanpa tanggal → sekarang. */
function resolvePublishedAt(status: "draft" | "published", raw?: string | null): string | null {
  let at = raw && raw.trim() ? new Date(raw).toISOString() : null;
  if (status === "published" && !at) at = new Date().toISOString();
  return at;
}

export async function createNews(input: NewsInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = newsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const d = parsed.data;
  const { data, error } = await supabase
    .from("news")
    .insert({
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      category: d.category,
      cover: d.cover,
      author: d.author,
      read_minutes: d.read_minutes,
      content: d.content,
      thumbnail_path: d.thumbnail_path ?? null,
      status: d.status,
      published_at: resolvePublishedAt(d.status, d.published_at),
    })
    .select("id")
    .single();
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateNews(d.slug);
  return { ok: true, id: data.id };
}

export async function updateNews(id: string, input: NewsInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = newsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const d = parsed.data;
  const { error } = await supabase
    .from("news")
    .update({
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      category: d.category,
      cover: d.cover,
      author: d.author,
      read_minutes: d.read_minutes,
      content: d.content,
      thumbnail_path: d.thumbnail_path ?? null,
      status: d.status,
      published_at: resolvePublishedAt(d.status, d.published_at),
    })
    .eq("id", id)
    .is("deleted_at", null);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateNews(d.slug);
  return { ok: true, id };
}

export async function toggleNewsPublish(id: string, publish: boolean): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const update = publish
    ? { status: "published" as const, published_at: new Date().toISOString() }
    : { status: "draft" as const };
  const { error } = await supabase.from("news").update(update).eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateNews();
  return { ok: true, id };
}

export async function deleteNews(id: string): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("news")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateNews();
  return { ok: true, id };
}
