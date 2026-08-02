# Fase 3 — Backend & Admin CMS — Design

Status: approved to execute (user directive "eksekusikan hingga fase 3 selesai").
Terkait: [prd.md](../../prd.md) · [arsitektur.md](../../arsitektur.md) · [security.md](../../security.md) · [roadmap.md](../../roadmap.md)

## Tujuan
Klien bisa kelola konten sendiri; situs publik menarik data nyata dari Supabase.
Exit: admin non-teknis publish 1 promo & 1 berita → tampil di publik < 3 menit.

## Keputusan kunci
1. **Supabase ready-to-connect + graceful fallback.** Semua kode + migrasi + seed
   ditulis. Layer query publik **fallback ke konten statis** (`lib/content.ts`) saat
   env Supabase tidak ada, sehingga situs tetap build/run sekarang dan otomatis
   pakai DB begitu kredensial diisi. `isSupabaseConfigured()` jadi saklarnya.
2. **Editor konten = model blok bertipe.** Konten Berita disimpan sebagai JSONB
   `NewsBlock[]` (p/h2/ul/quote) dan dirender ulang oleh `RichContent` yang sudah
   ada. Tidak ada HTML mentah → permukaan XSS minimal, sulit dirusak admin.
3. **Email = Resend, no-op anggun** saat `RESEND_API_KEY` kosong (tetap tersimpan di DB).

## Arsitektur data
Tipe publik kanonik tetap `Product` / `NewsItem` / `Promo` di `lib/content.ts`.
`lib/queries/*` mengembalikan tipe yang sama; saat DB aktif, memetakan baris DB →
tipe tsb. Halaman publik hanya diubah dari pemanggilan sinkron → `await` query.

### Skema (Supabase Postgres) — `supabase/migrations/0001_init.sql`
- `products(id, icon, title, slug*, category, excerpt, tagline, features jsonb,
  steps jsonb, highlights jsonb, image_path, sort_order, is_active, timestamps, deleted_at)`
- `news(id, slug*, title, excerpt, category, cover, author, read_minutes,
  content jsonb, thumbnail_path, status, published_at, timestamps, deleted_at)`
- `promos(id, slug*, title, description, tag, code, long_desc, mechanism jsonb,
  terms jsonb, banner_path, starts_at, ends_at, status, timestamps, deleted_at)`
- `contact_messages(id, name, whatsapp, email, message, status, ip, user_agent, created_at)`
- `site_settings(id singleton, play_store_url, whatsapp, whatsapp_display, telegram,
  email, address, map_lat, map_lng, about_content, social_proof jsonb, updated_at)`
- RLS aktif semua tabel (policy publik = hanya baris "tampil publik"; tulis =
  authenticated). Storage bucket `media` (baca publik, tulis authenticated).
- `supabase/seed.sql`: produk, promo, dan sebagian berita dari data Fase 2.

## Auth & proteksi
- Supabase Auth email/password, satu akun (registrasi off — di dashboard).
- `src/middleware.ts`: refresh sesi + proteksi `/admin/*` (redirect ke login),
  login→dashboard bila sudah masuk. RLS lapis kedua di DB.
- `src/app/admin/layout.tsx`: guard sesi server-side + shell (sidebar).

## Mutasi
- **Server Actions** (`src/actions/*`): cek `auth.getUser()` → validasi Zod →
  mutasi → `revalidatePath()` halaman publik terkait (ISR on-demand).
- **Form kontak**: Route Handler `POST /api/kontak` (Zod + honeypot + cek waktu +
  rate limit in-memory + insert via service-role + Resend). ContactForm → fetch.
- **Revalidate webhook**: `POST /api/revalidate` dijaga `REVALIDATE_SECRET`.

## Admin (src/app/admin)
login · dashboard (hitung + shortcut) · produk/berita/promo (list/new/[id]/edit +
publish toggle + hapus konfirmasi + preview) · kontak (inbox + ubah status) ·
pengaturan (link/kontak/tentang/bukti sosial).
Komponen: `AdminShell`, `ImageUploader` (kompres canvas→webp, upload Storage),
`BlockEditor` (NewsBlock[]), `RowActions` (publish/hapus).

## Rendering/caching
Halaman publik: `revalidate` + on-demand `revalidatePath` dari actions. Admin: dinamis.

## Wiring settings (scope Fase 3)
`getSettings()` (merge default `site.ts` ⊕ DB) dipakai Tentang Kami (about + bukti
sosial) & Kontak (kanal). Navbar/Footer tetap default statis (propagasi penuh = follow-up).

## Non-goals
MFA (Fase 5), CAPTCHA (Fase 5), GA4/SEO/JSON-LD (Fase 5), full settings propagation.
