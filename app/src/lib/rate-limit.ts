/**
 * Rate limiter in-memory (fixed window) — best-effort per instance.
 *
 * BATAS YANG DISADARI (security.md A05/A07): serverless = banyak instance, jadi
 * penghitung ini TIDAK dibagi antar-instance. Penyerang yang gigih bisa memakai
 * beberapa koneksi untuk mendapat jatah lebih besar. Ini tetap dipertahankan di
 * v1 karena:
 *   - ia sudah menghentikan bot spam biasa (yang menembak dari 1 IP, cepat),
 *   - Supabase Auth punya rate limit sendiri di sisi server untuk login, dan
 *   - form kontak berlapis honeypot + cek waktu isi.
 * Naikkan ke Upstash Redis (state bersama) begitu ada tanda spam nyata —
 * lihat docs/fase5-verifikasi.md.
 */
type Rec = { count: number; resetAt: number };
const hits = new Map<string, Rec>();

/** Buang entri kedaluwarsa sesekali agar Map tak tumbuh tanpa batas. */
function sweep(now: number) {
  if (hits.size < 500) return;
  for (const [key, rec] of hits) if (now > rec.resetAt) hits.delete(key);
}

export function rateLimit(key: string, limit = 5, windowMs = 60_000): { ok: boolean; remaining: number } {
  const now = Date.now();
  sweep(now);
  const rec = hits.get(key);
  if (!rec || now > rec.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (rec.count >= limit) return { ok: false, remaining: 0 };
  rec.count += 1;
  return { ok: true, remaining: limit - rec.count };
}

/** IP klien di balik proxy Vercel. "unknown" bila tak terbaca. */
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
