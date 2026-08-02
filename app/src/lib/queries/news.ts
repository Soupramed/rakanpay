import "server-only";
import {
  news as staticNews,
  getNews as staticGetNews,
  latestNews as staticLatestNews,
  relatedNews as staticRelatedNews,
  type NewsItem,
} from "@/lib/content";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import { rowToNews } from "./map";

/** Semua berita published (terbaru dulu). Fallback ke konten statis. */
export async function getPublishedNews(): Promise<NewsItem[]> {
  if (!isSupabaseConfigured()) return staticNews;
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .is("deleted_at", null)
    .order("published_at", { ascending: false });
  if (error || !data) return staticNews;
  return data.map(rowToNews);
}

export async function getNews(slug: string): Promise<NewsItem | undefined> {
  if (!isSupabaseConfigured()) return staticGetNews(slug);
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .is("deleted_at", null)
    .maybeSingle();
  // DB tak terjangkau → fallback statis; baris tak ada tanpa error = 404 asli.
  if (error) return staticGetNews(slug);
  return data ? rowToNews(data) : undefined;
}

export async function latestNews(n = 3): Promise<NewsItem[]> {
  if (!isSupabaseConfigured()) return staticLatestNews(n);
  const all = await getPublishedNews();
  return all.slice(0, n);
}

export async function relatedNews(slug: string, n = 3): Promise<NewsItem[]> {
  if (!isSupabaseConfigured()) return staticRelatedNews(slug, n);
  const all = await getPublishedNews();
  const current = all.find((x) => x.slug === slug);
  if (!current) return all.slice(0, n);
  const sameCat = all.filter((x) => x.slug !== slug && x.category === current.category);
  const rest = all.filter((x) => x.slug !== slug && x.category !== current.category);
  return [...sameCat, ...rest].slice(0, n);
}

export async function getNewsSlugs(): Promise<string[]> {
  const all = await getPublishedNews();
  return all.map((n) => n.slug);
}
