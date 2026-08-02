/**
 * Analytics & konversi (prd.md §5.1, §10 — GA4 + UTM ke Play Store).
 *
 * Tiga event konversi yang diminta roadmap Fase 5:
 *   - `click_download` : klik CTA unduh Play Store
 *   - `click_cs`       : klik kanal CS (WhatsApp / Telegram)
 *   - `contact_submit` : form kontak terkirim
 *
 * Pelacakan klik memakai **event delegation** (lihat components/site/Analytics.tsx):
 * link cukup diberi atribut `data-ga-event` + `data-ga-location`. Dengan begitu
 * tombol CTA tetap Server Component — tak perlu "use client" hanya demi onClick.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

/** GA hanya dimuat bila Measurement ID diisi (dev/preview biasanya kosong). */
export const gaEnabled = Boolean(GA_ID);

export type GaEvent = "click_download" | "click_cs" | "contact_submit";

/** Sumber trafik untuk UTM & properti event — dipakai konsisten di seluruh situs. */
export type CtaLocation =
  | "navbar"
  | "hero"
  | "beranda_cta"
  | "cta_band"
  | "footer"
  | "produk_detail"
  | "promo_detail"
  | "kontak"
  | "kontak_sukses";

/**
 * Bubuhkan UTM ke URL Play Store supaya install dari web terlacak
 * (Play Console → Acquisition, dan GA4 bila ditautkan).
 * `utm_content` = posisi tombol, agar terlihat CTA mana yang paling menghasilkan.
 */
export function storeUrl(playStoreUrl: string, location: CtaLocation): string {
  try {
    const url = new URL(playStoreUrl);
    url.searchParams.set("utm_source", "website");
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("utm_campaign", "rakanpay_web");
    url.searchParams.set("utm_content", location);
    return url.toString();
  } catch {
    return playStoreUrl;
  }
}

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Kirim event ke GA4. No-op bila GA tidak aktif atau dipanggil di server. */
export function trackEvent(event: GaEvent, params: GtagParams = {}): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}
