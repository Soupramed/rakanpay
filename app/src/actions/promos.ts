"use server";

import { revalidatePath } from "next/cache";
import { promoSchema, type PromoInput } from "@/lib/validators/content";
import { requireUser, humanizeDbError, type ActionResult } from "./guard";

function revalidatePromo(slug?: string) {
  revalidatePath("/");
  revalidatePath("/promo");
  if (slug) revalidatePath(`/promo/${slug}`);
}

function toRow(d: PromoInput) {
  return {
    slug: d.slug,
    title: d.title,
    description: d.description,
    tag: d.tag,
    code: d.code && d.code.trim() ? d.code.trim() : null,
    long_desc: d.long_desc,
    mechanism: d.mechanism,
    terms: d.terms,
    banner_path: d.banner_path ?? null,
    starts_at: d.starts_at,
    ends_at: d.ends_at && d.ends_at.trim() ? d.ends_at : null,
    status: d.status,
  };
}

export async function createPromo(input: PromoInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = promoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const { data, error } = await supabase.from("promos").insert(toRow(parsed.data)).select("id").single();
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePromo(parsed.data.slug);
  return { ok: true, id: data.id };
}

export async function updatePromo(id: string, input: PromoInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = promoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const { error } = await supabase.from("promos").update(toRow(parsed.data)).eq("id", id).is("deleted_at", null);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePromo(parsed.data.slug);
  return { ok: true, id };
}

export async function togglePromoPublish(id: string, publish: boolean): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("promos")
    .update({ status: publish ? "published" : "draft" })
    .eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePromo();
  return { ok: true, id };
}

export async function deletePromo(id: string): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("promos")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePromo();
  return { ok: true, id };
}
