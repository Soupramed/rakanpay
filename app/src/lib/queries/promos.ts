import "server-only";
import {
  promos as staticPromos,
  getPromo as staticGetPromo,
  activePromos as staticActivePromos,
  otherPromos as staticOtherPromos,
  type Promo,
} from "@/lib/content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import { rowToPromo } from "./map";

/**
 * Promo tampil publik: published & belum kedaluwarsa (RLS juga menyaring).
 * Promo lewat ends_at otomatis hilang. Fallback ke konten statis.
 */
export async function getVisiblePromos(): Promise<Promo[]> {
  if (!isSupabaseConfigured()) return staticPromos;
  const supabase = createPublicClient();
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .eq("status", "published")
    .is("deleted_at", null)
    .or(`ends_at.is.null,ends_at.gte.${today}`)
    .order("starts_at", { ascending: false });
  if (error || !data) return staticPromos;
  return data.map(rowToPromo);
}

/** Untuk beranda & daftar: promo aktif. */
export async function activePromos(): Promise<Promo[]> {
  if (!isSupabaseConfigured()) return staticActivePromos();
  const all = await getVisiblePromos();
  return all.filter((p) => p.status === "Aktif");
}

export async function getPromo(slug: string): Promise<Promo | undefined> {
  if (!isSupabaseConfigured()) return staticGetPromo(slug);
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .is("deleted_at", null)
    .maybeSingle();
  // DB tak terjangkau → fallback statis; baris tak ada tanpa error = 404 asli.
  if (error) return staticGetPromo(slug);
  return data ? rowToPromo(data) : undefined;
}

export async function otherPromos(slug: string, n = 3): Promise<Promo[]> {
  if (!isSupabaseConfigured()) return staticOtherPromos(slug, n);
  const all = await getVisiblePromos();
  return all.filter((p) => p.slug !== slug).slice(0, n);
}

export async function getPromoSlugs(): Promise<string[]> {
  const all = await getVisiblePromos();
  return all.map((p) => p.slug);
}
