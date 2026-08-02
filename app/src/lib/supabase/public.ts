import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";
import type { Database } from "@/types/db";

/**
 * Client publik TANPA cookie/sesi — untuk membaca konten publik (produk, berita,
 * promo) yang tidak bergantung pada pengguna. RLS tetap berlaku lewat anon key.
 *
 * Kenapa terpisah dari server.ts:
 * - Aman dipanggil di build time (`generateStaticParams`, `generateMetadata`)
 *   yang berjalan tanpa request HTTP — tidak menyentuh `cookies()`.
 * - Tidak memaksa halaman jadi dynamic, sehingga ISR (`revalidate`) bekerja.
 *
 * Panggil hanya bila isSupabaseConfigured() === true.
 */
export function createPublicClient() {
  return createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
