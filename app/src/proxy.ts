import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { buildCsp } from "@/lib/security/csp";

const isDev = process.env.NODE_ENV === "development";

/**
 * Dua tugas (security.md A01/A05):
 *  1. Content-Security-Policy untuk semua halaman — profil ketat (nonce) di
 *     /admin/*, profil statis di situs publik agar ISR tetap hidup. Alasan
 *     lengkap ada di lib/security/csp.ts.
 *  2. Proteksi /admin/* lapis edge + refresh sesi. RLS = lapis kedua di DB.
 *
 * Header keamanan statis (HSTS, nosniff, dll.) diset di next.config.ts agar
 * ikut terpasang pada route yang tidak dilewati proxy (mis. /api, aset).
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // ---------- Situs publik: tanpa nonce, tanpa panggilan Supabase ----------
  if (!isAdmin) {
    const response = NextResponse.next();
    response.headers.set("Content-Security-Policy", buildCsp({ isDev }));
    return response;
  }

  // ---------- Admin: nonce per request + guard sesi ----------
  const nonce = crypto.randomUUID().replace(/-/g, "");
  const csp = buildCsp({ nonce, isDev });

  const { user, applyCookies } = await updateSession(request);
  const isLogin = pathname === "/admin/login";

  const redirectTo = (path: string, search = "") => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = search;
    const res = applyCookies(NextResponse.redirect(url));
    res.headers.set("Content-Security-Policy", csp);
    return res;
  };

  if (!isLogin && !user) {
    return redirectTo("/admin/login", `?next=${encodeURIComponent(pathname)}`);
  }
  if (isLogin && user) {
    return redirectTo("/admin");
  }

  // Next.js membaca nonce dari header CSP pada *request* untuk menyuntikkannya
  // ke script framework; `x-nonce` dipakai komponen kita sendiri.
  //
  // `x-admin-*` membawa identitas yang BARU SAJA diverifikasi getUser() ke
  // layout, supaya layout tidak perlu memanggil Supabase lagi — itu satu round
  // trip jaringan penuh di setiap navigasi admin. Header selalu di-set di sini,
  // jadi nilai kiriman klien pasti tertimpa; RLS tetap otoritas atas data.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);
  requestHeaders.set("x-admin-id", user?.id ?? "");
  requestHeaders.set("x-admin-email", user?.email ?? "");

  const response = applyCookies(NextResponse.next({ request: { headers: requestHeaders } }));
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    /*
     * Semua route kecuali:
     * - /api/*        (respons JSON; header dasar tetap dari next.config)
     * - _next/static, _next/image, favicon (aset build)
     * - berkas statis dengan ekstensi gambar
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
  ],
};
