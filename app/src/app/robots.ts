import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * robots.txt. `/admin` & `/api` di-disallow agar tak masuk indeks — ini murni
 * kebersihan SEO, BUKAN kontrol keamanan (robots.txt bersifat sukarela).
 * Proteksi sesungguhnya ada di proxy + layout guard + RLS (security.md A01).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/ui-kit"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
