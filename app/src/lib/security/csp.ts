/**
 * Content Security Policy (security.md A03/A05).
 *
 * Dua profil, sengaja berbeda — alasannya penting:
 *
 * - `/admin/*` → CSP KETAT berbasis nonce (`'strict-dynamic'`, tanpa
 *   `'unsafe-inline'` pada script). Halaman admin memang selalu dynamic
 *   (auth + cookie), jadi nonce TIDAK mengorbankan apa pun. Di sinilah aset
 *   bernilai berada: sesi admin, inbox kontak (PII), dan integritas konten.
 *
 * - Situs publik → CSP statis tanpa nonce. Nonce mewajibkan dynamic rendering
 *   dan mematikan ISR/cache CDN (dokumentasi Next.js), yang langsung menabrak
 *   target prd.md §9 (Lighthouse ≥ 90, LCP < 2.5s, "ISR + pagination").
 *   Permukaan XSS di situs publik nyaris nol: tidak ada `dangerouslySetInnerHTML`,
 *   konten kaya dirender sebagai blok JSON yang di-escape React, dan input
 *   publik (form kontak) tidak pernah dipantulkan kembali ke halaman.
 *   Sisanya tetap dikunci: `default-src 'self'`, `object-src 'none'`,
 *   `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`.
 *
 * `style-src` memakai `'unsafe-inline'` di kedua profil: atribut `style={{…}}`
 * React tidak bisa diberi nonce (nonce hanya berlaku untuk elemen <style>),
 * dan Next.js menyuntik style inline sendiri. Risiko CSS-injection jauh di
 * bawah script-injection, jadi ini trade-off yang disengaja.
 */

const GA_SCRIPT = "https://www.googletagmanager.com";
const GA_CONNECT = [
  "https://www.google-analytics.com",
  "https://region1.google-analytics.com",
  "https://analytics.google.com",
];

/**
 * Tidak ada allowlist font eksternal: sejak Fase 5 semua font di-self-host lewat
 * next/font (lib/fonts.ts), jadi `font-src 'self'` sudah cukup. Ini sekaligus
 * menutup dua origin pihak ketiga dari CSP.
 */

/** Origin Supabase dari env (kosong = mode fallback statis, tak perlu allowlist). */
function supabaseOrigin(): string[] {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return [];
  try {
    return [new URL(raw).origin];
  } catch {
    return [];
  }
}

const join = (...parts: (string | string[])[]) => parts.flat().filter(Boolean).join(" ");

/** Rangkai directive map → satu baris header. */
function serialize(directives: Record<string, string>): string {
  return Object.entries(directives)
    .map(([key, value]) => (value ? `${key} ${value}` : key))
    .join("; ");
}

export function buildCsp({ nonce, isDev }: { nonce?: string; isDev: boolean }): string {
  const supabase = supabaseOrigin();

  // React memakai eval untuk stack trace yang lebih baik — hanya di dev.
  const devEval = isDev ? "'unsafe-eval'" : "";

  const scriptSrc = nonce
    ? // Profil admin: nonce + strict-dynamic (host allowlist diabaikan browser).
      join("'self'", `'nonce-${nonce}'`, "'strict-dynamic'", devEval)
    : // Profil publik: 'unsafe-inline' diperlukan untuk script bootstrap Next.js
      // pada halaman statis (tidak ada request → tidak ada nonce).
      join("'self'", "'unsafe-inline'", GA_SCRIPT, devEval);

  return serialize({
    "default-src": "'self'",
    "script-src": scriptSrc,
    "style-src": join("'self'", "'unsafe-inline'"),
    "font-src": join("'self'", "data:"),
    "img-src": join("'self'", "data:", "blob:", supabase, GA_SCRIPT, GA_CONNECT),
    "connect-src": join("'self'", supabase, GA_SCRIPT, GA_CONNECT, isDev ? "ws:" : ""),
    "frame-src": "'none'",
    "object-src": "'none'",
    "base-uri": "'self'",
    "form-action": "'self'",
    "frame-ancestors": "'none'",
    "upgrade-insecure-requests": "",
  });
}

/**
 * Header keamanan statis (security.md A02/A05) — sama untuk semua route.
 * HSTS hanya berarti di HTTPS; aman dikirim di dev (browser abaikan di http).
 */
export const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-DNS-Prefetch-Control": "on",
};
