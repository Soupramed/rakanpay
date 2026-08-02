import type { MetadataRoute } from "next";
import { getPublishedNews } from "@/lib/queries/news";
import { getProducts } from "@/lib/queries/products";
import { getVisiblePromos } from "@/lib/queries/promos";
import { SITE_URL } from "@/lib/seo";

/**
 * Sitemap dinamis — hanya konten yang benar-benar publik.
 * Query yang sama dipakai halaman publik, jadi draft/promo kedaluwarsa tidak
 * pernah bocor ke sitemap (security.md A01 + prd.md §7.4).
 */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, products, promos] = await Promise.all([
    getPublishedNews(),
    getProducts(),
    getVisiblePromos(),
  ]);

  const now = new Date();

  const statics: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/produk`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/promo`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/berita`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/tentang-kami`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/kontak`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  return [
    ...statics,
    ...products.map((p) => ({
      url: `${SITE_URL}/produk/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...news.map((n) => ({
      url: `${SITE_URL}/berita/${n.slug}`,
      lastModified: new Date(n.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...promos.map((p) => ({
      url: `${SITE_URL}/promo/${p.slug}`,
      lastModified: new Date(p.startsAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
