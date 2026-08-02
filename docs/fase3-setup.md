# Fase 3 — Panduan Menghubungkan Supabase

Situs berjalan **tanpa Supabase** (mode fallback: konten statis). Untuk mengaktifkan
CMS admin & data nyata, ikuti langkah berikut. Terkait: [arsitektur.md](arsitektur.md) · [security.md](security.md).

## 1. Buat project Supabase
1. Buat project baru di https://supabase.com.
2. Salin **Project URL** dan **anon key** (Settings → API), serta **service_role key**.

## 2. Isi environment (`app/.env.local`)
Salin dari `app/.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...        # server-only
RESEND_API_KEY=...                    # opsional (notifikasi email)
CONTACT_NOTIFY_EMAIL=admin@rakanponsel.co.id
REVALIDATE_SECRET=isi-string-acak
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 3. Jalankan migrasi + seed
Lewat Supabase SQL Editor (atau `supabase db push`):
1. Tempel isi `app/supabase/migrations/0001_init.sql` → Run (skema + RLS + Storage bucket `media`).
2. (Opsional) Tempel `app/supabase/seed.sql` → Run (mengisi produk/berita/promo contoh).

> Seed dibuat ulang dari konten Fase 2 dengan `npx tsx scripts/gen-seed.ts > supabase/seed.sql`.

## 4. Buat SATU akun admin (registrasi publik OFF)
1. Authentication → Providers → **matikan "Allow new users to sign up"**.
2. Authentication → Users → **Add user** (email + password kuat, min 12 karakter).
3. (Disarankan) aktifkan MFA bila plan mendukung — akun tunggal = titik kritis (security.md A07).

## 5. Coba
- `npm --prefix app run dev` → buka `/admin/login`, masuk dengan akun admin.
- Buat 1 promo & 1 berita berstatus **Publish** → cek langsung tampil di `/promo` & `/berita`.
- Kirim form di `/kontak` → cek masuk ke `/admin/kontak` (dan email bila Resend diisi).

## 6. Produksi (Vercel)
- Set semua env di Vercel (Production/Preview terpisah), termasuk `SUPABASE_SERVICE_ROLE_KEY`
  dan `REVALIDATE_SECRET` (jangan pakai prefix `NEXT_PUBLIC_`).
- (Opsional) Supabase Database Webhook → `POST /api/revalidate?secret=REVALIDATE_SECRET`
  body `{ "path": "/berita" }` untuk on-demand ISR dari perubahan DB.

## Catatan keamanan (sudah diterapkan)
- RLS aktif di semua tabel; publik hanya baca konten tampil-publik; inbox tak terbaca publik.
- `/admin/*` dijaga proxy + guard layout + RLS.
- Form kontak: validasi Zod + honeypot + cek waktu + rate limit; insert via service-role.
- Header keamanan dasar di `next.config.ts` (CSP penuh menyusul Fase 5).
