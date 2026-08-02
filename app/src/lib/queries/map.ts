/** Pemetaan baris DB → tipe publik kanonik (lib/content.ts). */
import type {
  NewsCategory,
  NewsItem,
  Product,
  ProductCategory,
  Promo,
  PromoStatus,
} from "@/lib/content";
import type { NewsRow, ProductRow, PromoRow } from "@/types/db";
import { publicMediaUrl } from "@/lib/supabase/media";

export function rowToProduct(r: ProductRow): Product {
  return {
    icon: r.icon,
    title: r.title,
    slug: r.slug,
    category: r.category as ProductCategory,
    excerpt: r.excerpt,
    tagline: r.tagline,
    features: r.features ?? [],
    steps: r.steps ?? [],
    highlights: r.highlights ?? [],
    image: publicMediaUrl(r.image_path),
  };
}

export function rowToNews(r: NewsRow): NewsItem {
  const iso = (r.published_at ?? r.created_at).slice(0, 10);
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    category: r.category as NewsCategory,
    cover: r.cover,
    date: iso,
    author: r.author,
    readMinutes: r.read_minutes,
    content: r.content ?? [],
    image: publicMediaUrl(r.thumbnail_path),
  };
}

function promoStatus(r: PromoRow): PromoStatus {
  const today = new Date().toISOString().slice(0, 10);
  return r.ends_at && r.ends_at < today ? "Berakhir" : "Aktif";
}

export function rowToPromo(r: PromoRow): Promo {
  return {
    slug: r.slug,
    title: r.title,
    desc: r.description,
    tag: r.tag,
    startsAt: r.starts_at,
    endsAt: r.ends_at ?? r.starts_at,
    status: promoStatus(r),
    code: r.code ?? undefined,
    longDesc: r.long_desc,
    mechanism: r.mechanism ?? [],
    terms: r.terms ?? [],
    image: publicMediaUrl(r.banner_path),
  };
}
