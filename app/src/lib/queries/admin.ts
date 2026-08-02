import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { ContactRow, NewsRow, ProductRow, PromoRow, SettingsRow } from "@/types/db";

/** Query admin — pakai sesi (RLS admin melihat semua baris non-deleted). */

export async function adminListProducts(): Promise<ProductRow[]> {
  const s = await createClient();
  const { data } = await s
    .from("products")
    .select("*")
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function adminGetProduct(id: string): Promise<ProductRow | null> {
  const s = await createClient();
  const { data } = await s.from("products").select("*").eq("id", id).is("deleted_at", null).maybeSingle();
  return data ?? null;
}

export async function adminListNews(): Promise<NewsRow[]> {
  const s = await createClient();
  const { data } = await s
    .from("news")
    .select("*")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function adminGetNews(id: string): Promise<NewsRow | null> {
  const s = await createClient();
  const { data } = await s.from("news").select("*").eq("id", id).is("deleted_at", null).maybeSingle();
  return data ?? null;
}

export async function adminListPromos(): Promise<PromoRow[]> {
  const s = await createClient();
  const { data } = await s
    .from("promos")
    .select("*")
    .is("deleted_at", null)
    .order("starts_at", { ascending: false });
  return data ?? [];
}

export async function adminGetPromo(id: string): Promise<PromoRow | null> {
  const s = await createClient();
  const { data } = await s.from("promos").select("*").eq("id", id).is("deleted_at", null).maybeSingle();
  return data ?? null;
}

export async function adminListContacts(): Promise<ContactRow[]> {
  const s = await createClient();
  const { data } = await s
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function adminGetSettings(): Promise<SettingsRow | null> {
  const s = await createClient();
  const { data } = await s.from("site_settings").select("*").eq("id", 1).maybeSingle();
  return data ?? null;
}

export type AdminCounts = {
  productsActive: number;
  newsPublished: number;
  promosRunning: number;
  contactsNew: number;
};

export async function adminCounts(): Promise<AdminCounts> {
  const s = await createClient();
  const today = new Date().toISOString().slice(0, 10);
  const [p, n, pr, c] = await Promise.all([
    s.from("products").select("*", { count: "exact", head: true }).eq("is_active", true).is("deleted_at", null),
    s.from("news").select("*", { count: "exact", head: true }).eq("status", "published").is("deleted_at", null),
    s
      .from("promos")
      .select("*", { count: "exact", head: true })
      .eq("status", "published")
      .is("deleted_at", null)
      .or(`ends_at.is.null,ends_at.gte.${today}`),
    s.from("contact_messages").select("*", { count: "exact", head: true }).eq("status", "new"),
  ]);
  return {
    productsActive: p.count ?? 0,
    newsPublished: n.count ?? 0,
    promosRunning: pr.count ?? 0,
    contactsNew: c.count ?? 0,
  };
}
