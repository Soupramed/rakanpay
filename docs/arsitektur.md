# Arsitektur — RakanPay Web

Stack: **Next.js (App Router) · Vercel · Supabase**. Terkait: [prd.md](prd.md) · [desain.md](desain.md) · [security.md](security.md)

---

## 1. Ringkasan arsitektur

```
                         ┌──────────────────────────────┐
   Pengunjung  ─────────▶│  Vercel Edge / CDN           │
   (mobile-first)        │  Next.js 15 (App Router)     │
                         │  ├─ Situs publik (ISR/SSG)   │
   Admin ───login──────▶ │  └─ /admin (SSR, protected)  │
                         └───────────────┬──────────────┘
                                         │  Supabase JS (server & browser)
                                         ▼
                         ┌──────────────────────────────┐
                         │  Supabase                    │
                         │  ├─ Postgres (+ RLS)         │
                         │  ├─ Auth (admin login)       │
                         │  ├─ Storage (gambar)         │
                         │  └─ Edge Functions (opsional)│
                         └──────────────────────────────┘
```

**Prinsip:**
- Halaman publik **cepat & SEO-friendly** → dominan Server Components + **ISR** (Incremental Static Regeneration), di-revalidate saat konten berubah.
- Halaman admin **dinamis & aman** → SSR, dilindungi proxy + Supabase Auth + RLS.
- **Row Level Security (RLS)** adalah garis pertahanan utama data: publik hanya boleh membaca konten `published`; tulis hanya untuk admin terautentikasi.

---

## 2. Teknologi

| Lapisan | Pilihan | Catatan |
|---|---|---|
| Framework | **Next.js 15**, App Router, React Server Components | TypeScript wajib |
| Bahasa | **TypeScript** (strict) | |
| Styling | **Tailwind CSS** + CSS variables (design tokens dari [desain.md](desain.md)) | Opsional shadcn/ui untuk primitif admin |
| Animasi | **Motion (Framer Motion)**, Lenis (opsional) | Sesuai token gerak desain |
| Database | **Supabase Postgres** | |
| Auth | **Supabase Auth** (email/password) | **Satu akun admin** (registrasi publik off, tanpa peran) |
| Storage | **Supabase Storage** | Bucket gambar produk/berita/promo |
| Form/validasi | **React Hook Form + Zod** | Validasi klien & server |
| Editor konten | Tiptap (rich text) | Untuk berita/promo |
| Deploy | **Vercel** | Preview per-branch, produksi di `main` |
| Email notifikasi | Resend (atau SMTP) via Route Handler/Edge Function | Notifikasi kontak |
| Analytics | **Google Analytics 4** + Vercel Analytics (Web Vitals) | Tracking konversi install (UTM ke Play Store) |

---

## 3. Struktur folder

```
projectpay/
├── docs/                         # prd, desain, arsitektur, roadmap, security
├── public/                       # favicon, og-image, aset statis
├── src/
│   ├── app/
│   │   ├── (site)/               # grup rute publik (layout marketing)
│   │   │   ├── page.tsx           # Beranda
│   │   │   ├── produk/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── berita/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── promo/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── tentang-kami/page.tsx
│   │   │   └── kontak/page.tsx
│   │   ├── admin/                # grup rute admin (layout + guard)
│   │   │   ├── layout.tsx        # cek sesi; redirect ke /admin/login
│   │   │   ├── login/page.tsx
│   │   │   ├── page.tsx          # dashboard
│   │   │   ├── produk/…          # list / new / [id]/edit
│   │   │   ├── berita/…
│   │   │   ├── promo/…
│   │   │   ├── kontak/…          # inbox
│   │   │   └── pengaturan/page.tsx
│   │   ├── api/                  # Route Handlers (webhook, kontak, revalidate)
│   │   │   ├── kontak/route.ts
│   │   │   └── revalidate/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── layout.tsx            # root: font, metadata dasar
│   ├── components/
│   │   ├── ui/                   # tombol, kartu, badge, input (design system)
│   │   ├── site/                 # Hero, LiveTransactionStream, Navbar, Footer, dst.
│   │   └── admin/                # DataTable, Form fields, ImageUploader
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── server.ts         # createServerClient (cookies)
│   │   │   ├── browser.ts        # createBrowserClient
│   │   │   └── admin.ts          # service-role (SERVER ONLY, hati-hati)
│   │   ├── validators/           # skema Zod
│   │   ├── queries/              # fungsi data (getPublishedNews, dst.)
│   │   └── utils/
│   ├── actions/                  # Server Actions (mutasi admin)
│   ├── styles/globals.css        # tokens + Tailwind
│   └── types/                     # tipe DB (generate dari Supabase)
├── supabase/
│   ├── migrations/                # SQL migrasi (skema + RLS + policies)
│   └── seed.sql                   # data awal (opsional)
├── .env.local                     # TIDAK di-commit
├── .env.example
└── next.config.ts
```

---

## 4. Model data (Supabase Postgres)

Konvensi: `snake_case`, `id uuid default gen_random_uuid()`, `created_at`/`updated_at timestamptz`, `slug` unik, `status` enum, soft-delete via `deleted_at` (nullable).

```
categories            id, name, slug, sort_order, created_at
products              id, title, slug, category_id → categories,
                      icon, image_path, excerpt, content, sort_order,
                      is_active bool, created_at, updated_at, deleted_at

news                  id, title, slug, thumbnail_path, excerpt, content,
                      tags text[], author, status ('draft'|'published'),
                      published_at, created_at, updated_at, deleted_at

promos                id, title, slug, banner_path, description, terms,
                      code, starts_at, ends_at, status ('draft'|'published'),
                      created_at, updated_at, deleted_at

contact_messages      id, name, whatsapp, email, message,
                      status ('new'|'read'|'done'),
                      ip inet, user_agent, created_at

site_settings         id (singleton), play_store_url, whatsapp, telegram,
                      email, address, map_lat, map_lng,
                      about_content, social_proof jsonb, updated_at

profiles              id → auth.users, full_name
                      -- v1: satu akun admin. Tabel disimpan agar mudah
                      -- menambah peran/multi-admin di v2 tanpa migrasi besar.
```

**Indeks penting:** `products(category_id, is_active)`, `news(status, published_at desc)`, `promos(status, ends_at)`, unik pada semua `slug`.

**Logika tampil publik:**
- Produk: `is_active = true AND deleted_at IS NULL`.
- Berita: `status='published' AND published_at <= now() AND deleted_at IS NULL`.
- Promo: `status='published' AND (ends_at IS NULL OR ends_at >= now()) AND deleted_at IS NULL` → **promo kedaluwarsa otomatis hilang**.

---

## 5. Row Level Security (RLS) — inti keamanan data

RLS **diaktifkan di semua tabel**. Ringkas kebijakan:

| Tabel | SELECT publik | INSERT/UPDATE/DELETE |
|---|---|---|
| products, news, promos | Hanya baris yang memenuhi syarat "tampil publik" | Hanya user terautentikasi (= admin tunggal) |
| categories | Semua | Admin |
| contact_messages | ❌ tidak ada akses baca publik | INSERT: publik (via server/Route Handler dengan validasi) · READ/UPDATE: admin |
| site_settings | SELECT publik (field aman) | UPDATE: admin |
| profiles | ❌ | Admin |

Contoh policy (ilustratif):
```sql
alter table news enable row level security;

create policy "public reads published news"
on news for select
using (status = 'published' and published_at <= now() and deleted_at is null);

-- v1: registrasi publik dimatikan → satu-satunya user terautentikasi = admin
create policy "admin manages news"
on news for all
using  (auth.uid() is not null)
with check (auth.uid() is not null);
```
> Saat v2 butuh multi-peran, ganti kondisi menjadi cek `profiles.role` tanpa mengubah struktur tabel.

> **Service-role key hanya dipakai di server** (Route Handler/Edge Function) untuk operasi yang perlu bypass RLS (mis. insert `contact_messages` + baca IP). **Tidak pernah** dikirim ke browser.

---

## 6. Autentikasi & otorisasi admin

- **Supabase Auth** (email/password). **Satu akun admin**, dibuat manual sekali di dashboard Supabase. Registrasi publik **dimatikan** → tidak ada jalur membuat akun baru dari web.
- `src/app/admin/layout.tsx` (Server Component) memvalidasi sesi via `createServerClient` (membaca cookie). Tanpa sesi valid → `redirect('/admin/login')`.
- **Proxy** (`src/proxy.ts`, dulu bernama `middleware.ts` sebelum Next.js 16) me-refresh sesi Supabase & mem-proteksi seluruh `/admin/*` di edge (pertahanan lapis pertama), RLS pertahanan lapis kedua di DB.
- **Tanpa sistem peran di v1** — user terautentikasi = admin dengan hak penuh. Tabel `profiles` disiapkan untuk multi-peran di v2.
- Karena hanya ada satu akun (single point of access), **MFA sangat disarankan**. Password policy, lockout, dan detail lain → [security.md](security.md).

---

## 7. Pola akses data & mutasi

**Baca (publik):** Server Components memanggil fungsi di `lib/queries` menggunakan server client (anon key + RLS). Halaman di-cache dengan ISR.

**Tulis (admin):** **Server Actions** di `src/actions/*`:
1. Cek sesi + role.
2. Validasi input dengan Zod.
3. Mutasi ke Supabase.
4. `revalidatePath()` / `revalidateTag()` halaman publik terkait agar ISR ter-update.

**Form kontak (publik):** submit → **Route Handler** `/api/kontak` (server): validasi Zod + honeypot + rate limit → insert via service-role → kirim email (Resend). Mengembalikan status untuk UI.

**Contoh Server Action:**
```ts
// src/actions/promo.ts
'use server';
export async function createPromo(input: PromoInput) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');
  const parsed = promoSchema.parse(input);          // validasi server
  const { error } = await supabase.from('promos').insert(parsed);
  if (error) throw error;
  revalidatePath('/promo');
  revalidatePath('/');                               // beranda menampilkan promo terbaru
}
```

---

## 8. Media / gambar

- Upload dari admin → **Supabase Storage** (bucket `media`, path per-entitas: `produk/`, `berita/`, `promo/`).
- Simpan **path** di DB, render via `next/image` (loader Supabase / domain di `next.config`).
- Validasi tipe (jpg/png/webp) & ukuran maks di klien **dan** server; kompresi ke WebP.
- Bucket privat + signed URL untuk draft; publik untuk aset yang sudah tayang (atau selalu privat + signed, sesuai kebutuhan).

---

## 9. Rendering & caching

| Halaman | Strategi | Revalidate |
|---|---|---|
| Beranda, Produk, Berita (list/detail), Promo, Tentang | **ISR** (`revalidate` + on-demand) | On-demand via Server Action / webhook saat konten berubah |
| Kontak | Sebagian dinamis (form) | — |
| /admin/* | **SSR dinamis**, `no-store` | — |

On-demand revalidation: setelah admin publish/edit, Server Action memanggil `revalidatePath`. Alternatif: **Supabase Database Webhook** → Route Handler `/api/revalidate` (dengan secret).

---

## 10. SEO & metadata
- `generateMetadata` per halaman (title, description, canonical, Open Graph, Twitter).
- `app/sitemap.ts` dinamis (produk/berita/promo published), `app/robots.ts`.
- Structured data JSON-LD: `Organization` (Tentang), `Article` (berita), `BreadcrumbList`.
- OG image per artikel (opsional `@vercel/og`).

---

## 11. Environment variables

`.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # SERVER ONLY — jangan pernah expose ke klien
RESEND_API_KEY=                    # notifikasi email kontak
CONTACT_NOTIFY_EMAIL=              # tujuan notifikasi admin
REVALIDATE_SECRET=                 # untuk webhook revalidate
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_ID=                 # Google Analytics 4 Measurement ID (G-XXXX)
```
- `NEXT_PUBLIC_*` boleh ke browser. Selain itu **server-only**.
- Disimpan di Vercel Project Env (Production/Preview/Development terpisah).

---

## 12. Deployment (Vercel)
- Repo Git → Vercel. Push ke branch = **Preview Deployment**; merge ke `main` = **Production**.
- Env vars diset per environment di dashboard Vercel.
- Domain kustom + HTTPS otomatis.
- Migrasi DB via Supabase CLI (`supabase db push`) di alur rilis; migrasi disimpan di `supabase/migrations`.
- Rollback: redeploy build sebelumnya di Vercel.

---

## 13. Observability & Analytics
- **Google Analytics 4** (via `@next/third-parties/google` untuk load `gtag` yang efisien). Event kunci: klik CTA "Download di Play Store", klik WhatsApp CS, submit kontak. Tautan store memakai **UTM** agar konversi install terlacak.
- **Vercel Analytics** (Core Web Vitals) + log fungsi.
- Supabase logs & (opsional) alerting.
- Error tracking (opsional Sentry) untuk admin & Route Handler.
- GA harus masuk allowlist **CSP** dan (bila perlu) dipasang dengan mempertimbangkan consent/privasi — lihat [security.md](security.md).

---

## 14. Keputusan arsitektur (ADR ringkas)
1. **App Router + RSC** dipilih agar halaman marketing ringan (JS minimal) & SEO kuat.
2. **RLS sebagai otorisasi utama**, bukan hanya cek di aplikasi — data tetap aman meski ada bug di layer app.
3. **Server Actions** untuk mutasi admin (mengurangi boilerplate API, mutasi ada di server).
4. **ISR on-demand** menyeimbangkan kecepatan (statis) dan kesegaran (konten admin langsung tayang).
5. **Service-role key diisolasi ke server** → mencegah kebocoran hak akses.
