/**
 * Konfigurasi & deteksi ketersediaan Supabase.
 * Bila env belum diisi, situs jatuh ke mode fallback (konten statis lib/content.ts)
 * sehingga tetap build & jalan. Lihat docs/superpowers/specs Fase 3.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True bila URL + anon key tersedia (cukup untuk baca publik & auth). */
export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/** True bila service-role key tersedia (untuk insert kontak & upload server). */
export function hasServiceRole(): boolean {
  return Boolean(SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/** Nama bucket media di Supabase Storage. */
export const MEDIA_BUCKET = "media";
