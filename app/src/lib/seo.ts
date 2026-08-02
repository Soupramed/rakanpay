/**
 * SEO: URL kanonik + data terstruktur JSON-LD (prd.md §9).
 *
 * Catatan sengaja: rating & jumlah unduhan TIDAK dimasukkan sebagai
 * `aggregateRating`. Angka itu masih bertanda `unverified` di lib/site.ts, dan
 * markup rating yang tidak dikumpulkan sendiri melanggar pedoman structured
 * data Google (risiko manual action). Angka tetap tampil di UI sebagai klaim
 * biasa. Aktifkan hanya setelah klien memverifikasi sumbernya (prd.md §12).
 */
import { site } from "@/lib/site";
import type { NewsItem, Product, Promo } from "@/lib/content";

/** Basis URL kanonik. Domain final masih terbuka (prd.md §13) → dari env. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rakanponsel.co.id"
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Gambar OG bawaan (app/opengraph-image.tsx).
 *
 * WAJIB disebut eksplisit oleh setiap halaman yang mendeklarasikan `openGraph`
 * sendiri. Menyetel `openGraph` di sebuah page MENIMPA objek openGraph warisan —
 * termasuk gambar berbasis-file yang otomatis disuntik Next.js. Akibatnya halaman
 * yang hanya ingin menimpa `url` malah kehilangan og:image sepenuhnya dan tampil
 * tanpa gambar saat dibagikan ke WhatsApp/Facebook/X. Ini pernah terjadi di
 * /produk, /promo, /berita, /kontak & /tentang-kami (Fase 5).
 *
 * Halaman yang punya opengraph-image.tsx sendiri (berita & promo detail) tidak
 * memakai ini — file mereka lebih spesifik dan menang.
 */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "RakanPay — Agen Pulsa & PPOB dalam satu aplikasi",
};

/** Blok `openGraph` untuk halaman tanpa gambar khusus: URL kanonik + gambar bawaan. */
export function pageOpenGraph(path: string, extra: Record<string, unknown> = {}) {
  return { url: path, images: [defaultOgImage], ...extra };
}

type Json = Record<string, unknown>;

/** Organization — dipakai di seluruh situs (knowledge panel & E-E-A-T). */
export function organizationJsonLd(settings?: { email?: string; address?: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/icon.png"),
    description: site.descriptionShort,
    email: settings?.email || site.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
      addressLocality: settings?.address || site.address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: `+${site.whatsapp}`,
      availableLanguage: ["id"],
    },
  };
}

/** WebSite — memberi Google konteks nama situs. */
export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    inLanguage: "id-ID",
    publisher: { "@type": "Organization", name: site.legalName },
  };
}

/** MobileApplication — produk yang sebenarnya kita promosikan. */
export function mobileAppJsonLd(playStoreUrl: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: site.name,
    operatingSystem: "ANDROID",
    applicationCategory: "FinanceApplication",
    description: site.descriptionShort,
    installUrl: playStoreUrl,
    url: playStoreUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
    publisher: { "@type": "Organization", name: site.legalName },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(item: NewsItem): Json {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.excerpt,
    datePublished: item.date,
    dateModified: item.date,
    inLanguage: "id-ID",
    author: { "@type": "Person", name: item.author },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png") },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/berita/${item.slug}`) },
    image: absoluteUrl(`/berita/${item.slug}/opengraph-image`),
    articleSection: item.category,
  };
}

/** Layanan (produk) — Service lebih tepat daripada Product: tak ada harga tetap. */
export function serviceJsonLd(product: Product): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.title,
    serviceType: product.category,
    description: product.excerpt,
    url: absoluteUrl(`/produk/${product.slug}`),
    provider: { "@type": "Organization", name: site.legalName },
    areaServed: { "@type": "Country", name: "Indonesia" },
  };
}

/** Promo — SpecialAnnouncement dengan masa berlaku. */
export function promoJsonLd(promo: Promo): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SpecialAnnouncement",
    name: promo.title,
    text: promo.desc,
    datePosted: promo.startsAt,
    expires: promo.endsAt,
    url: absoluteUrl(`/promo/${promo.slug}`),
    category: "https://schema.org/PromotionalOffer",
    announcementLocation: { "@type": "Organization", name: site.legalName },
  };
}
