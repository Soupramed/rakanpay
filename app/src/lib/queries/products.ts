import "server-only";
import {
  products as staticProducts,
  getProduct as staticGetProduct,
  otherProducts as staticOtherProducts,
  type Product,
} from "@/lib/content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import { rowToProduct } from "./map";

/** Produk aktif untuk publik, urut sort_order. Fallback ke konten statis. */
export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return staticProducts;
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });
  if (error || !data) return staticProducts;
  return data.map(rowToProduct);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!isSupabaseConfigured()) return staticGetProduct(slug);
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .is("deleted_at", null)
    .maybeSingle();
  // DB tak terjangkau → pakai konten statis (konsisten dgn getProducts).
  // Baris tak ada tanpa error = 404 asli (jangan disamarkan).
  if (error) return staticGetProduct(slug);
  return data ? rowToProduct(data) : undefined;
}

export async function otherProducts(slug: string, n = 3): Promise<Product[]> {
  if (!isSupabaseConfigured()) return staticOtherProducts(slug, n);
  const all = await getProducts();
  return all.filter((p) => p.slug !== slug).slice(0, n);
}

export async function getProductSlugs(): Promise<string[]> {
  const all = await getProducts();
  return all.map((p) => p.slug);
}
