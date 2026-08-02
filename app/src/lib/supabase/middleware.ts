import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "./config";

type RefreshedCookie = { name: string; value: string; options: CookieOptions };

export type SessionResult = {
  /** Hasil verifikasi getUser() — sumber kebenaran auth untuk proxy. */
  user: User | null;
  /**
   * Menyalin cookie sesi yang baru disegarkan ke sebuah respons. Wajib dipanggil
   * pada SETIAP respons yang dikembalikan proxy, termasuk redirect — kalau tidak,
   * token hasil refresh hilang dan sesi bisa putus lebih cepat dari semestinya.
   */
  applyCookies: <T extends NextResponse>(response: T) => T;
};

/**
 * Memverifikasi & menyegarkan sesi Supabase di proxy (src/proxy.ts).
 *
 * Pembuatan respons sengaja diserahkan ke pemanggil: proxy perlu tahu user-nya
 * dulu sebelum menyusun header request hilir (lihat proxy.ts). Bila Supabase
 * belum dikonfigurasi, user = null → proxy mengalihkan /admin ke halaman login.
 */
export async function updateSession(request: NextRequest): Promise<SessionResult> {
  const refreshed: RefreshedCookie[] = [];
  const applyCookies = <T extends NextResponse>(response: T): T => {
    for (const { name, value, options } of refreshed) response.cookies.set(name, value, options);
    return response;
  };

  if (!isSupabaseConfigured()) return { user: null, applyCookies };

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        // Tulis ke request agar header `cookie` hilir ikut membawa token baru.
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        refreshed.push(...cookiesToSet);
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { user, applyCookies };
}
