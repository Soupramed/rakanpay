"use server";

import { revalidatePath } from "next/cache";
import { productSchema, type ProductInput } from "@/lib/validators/content";
import { requireUser, humanizeDbError, type ActionResult } from "./guard";

function revalidateProduct(slug?: string) {
  revalidatePath("/");
  revalidatePath("/produk");
  if (slug) revalidatePath(`/produk/${slug}`);
}

export async function createProduct(input: ProductInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const d = parsed.data;
  const { data, error } = await supabase
    .from("products")
    .insert({
      icon: d.icon,
      title: d.title,
      slug: d.slug,
      category: d.category,
      excerpt: d.excerpt,
      tagline: d.tagline,
      features: d.features,
      steps: d.steps,
      highlights: d.highlights,
      image_path: d.image_path ?? null,
      sort_order: d.sort_order,
      is_active: d.is_active,
    })
    .select("id")
    .single();
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateProduct(d.slug);
  return { ok: true, id: data.id };
}

export async function updateProduct(id: string, input: ProductInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const d = parsed.data;
  const { error } = await supabase
    .from("products")
    .update({
      icon: d.icon,
      title: d.title,
      slug: d.slug,
      category: d.category,
      excerpt: d.excerpt,
      tagline: d.tagline,
      features: d.features,
      steps: d.steps,
      highlights: d.highlights,
      image_path: d.image_path ?? null,
      sort_order: d.sort_order,
      is_active: d.is_active,
    })
    .eq("id", id)
    .is("deleted_at", null);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateProduct(d.slug);
  return { ok: true, id };
}

export async function toggleProductActive(id: string, isActive: boolean): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("products").update({ is_active: isActive }).eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateProduct();
  return { ok: true, id };
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("products")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidateProduct();
  return { ok: true, id };
}
