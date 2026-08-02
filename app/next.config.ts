import type { NextConfig } from "next";
import { SECURITY_HEADERS } from "./src/lib/security/csp";

/**
 * Header keamanan dasar (security.md A05) untuk SEMUA route — termasuk /api dan
 * aset yang tidak dilewati proxy. `Content-Security-Policy` sengaja TIDAK di
 * sini: nilainya berbeda per route (nonce di /admin) → diset di proxy.ts.
 */
const securityHeaders = Object.entries(SECURITY_HEADERS).map(([key, value]) => ({ key, value }));

/** Host Supabase Storage (dari env) untuk mengizinkan optimasi next/image. */
const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname;
  } catch {
    return "";
  }
})();

const nextConfig: NextConfig = {
  // Buang header `X-Powered-By: Next.js` — jangan bocorkan stack/versi (A05).
  poweredByHeader: false,
  images: {
    // AVIF lebih kecil, WebP sebagai fallback — sisanya JPEG/PNG asli.
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost
      ? [
          {
            protocol: "https",
            hostname: supabaseHost,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
