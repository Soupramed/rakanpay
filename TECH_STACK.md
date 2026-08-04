# 📚 RAKANPAY — Dokumentasi Tech Stack

Dokumen ini menjelaskan secara lengkap teknologi yang digunakan dalam proyek **RAKANPAY**, mulai dari frontend, backend, database, keamanan, hingga alat pengembangan (dev tools).

---

## 🗂️ Struktur Proyek

```
RAKANPAY-main/
├── app/                        # Aplikasi utama (Next.js)
│   ├── src/
│   │   ├── app/                # Halaman & API Routes (App Router)
│   │   │   ├── (site)/         # Halaman publik (beranda, produk, promo, dll)
│   │   │   ├── admin/          # Panel admin (CRUD konten + pengaturan)
│   │   │   └── api/            # Backend API Routes
│   │   │       ├── kontak/     # Endpoint formulir kontak
│   │   │       └── revalidate/ # Endpoint cache revalidation
│   │   ├── components/         # Komponen UI reusable
│   │   │   ├── site/           # Komponen halaman publik
│   │   │   ├── admin/          # Komponen panel admin
│   │   │   └── ui/             # Komponen UI generik (button, input, dll)
│   │   ├── lib/                # Utilitas & konfigurasi
│   │   │   ├── supabase/       # Client Supabase (browser, server, admin, middleware)
│   │   │   ├── security/       # Content Security Policy (CSP)
│   │   │   ├── queries/        # Query database Supabase
│   │   │   └── validators/     # Skema validasi Zod
│   │   ├── actions/            # Server Actions Next.js
│   │   ├── types/              # Definisi TypeScript types/interfaces
│   │   └── proxy.ts            # Middleware proxy + CSP nonce
│   ├── supabase/
│   │   ├── migrations/         # Migrasi skema database SQL
│   │   └── seed.sql            # Data awal (seed) database
│   └── scripts/                # Script utilitas & verifikasi
└── docs/                       # Dokumentasi tambahan proyek
```

---

## 🖥️ FRONTEND

### ⚛️ Next.js 16 (App Router)
- **Versi:** `16.2.10`
- Framework utama proyek ini. Menggunakan **App Router** (folder `src/app/`) yang mendukung Server Components, Streaming, dan Layouts bertingkat.
- Halaman publik tersedia di route `(site)/` dan panel admin di `admin/`.
- **Fitur yang digunakan:**
  - Server Components & Client Components
  - Nested Layouts (`layout.tsx`)
  - Loading UI (`loading.tsx`)
  - Error Boundaries (`error.tsx`)
  - Not Found page (`not-found.tsx`)
  - Sitemap & Robots auto-generate (`sitemap.ts`, `robots.ts`)
  - OpenGraph Image generation (`opengraph-image.tsx`)

### ⚛️ React 19
- **Versi:** `19.2.4`
- Library inti untuk membangun antarmuka pengguna berbasis komponen.

### 🎨 Tailwind CSS v4
- **Versi:** `^4`
- Framework CSS utility-first untuk styling. Dikonfigurasi dengan PostCSS (`postcss.config.mjs`).
- Semua styling ditulis langsung di class HTML menggunakan utility Tailwind.

### 🔷 TypeScript
- **Versi:** `^5`
- Semua file kode ditulis dalam TypeScript (`.ts` / `.tsx`) untuk keamanan tipe dan developer experience yang lebih baik.

### 🎯 Lucide React
- **Versi:** `^1.23.0`
- Library icon SVG yang digunakan di seluruh tampilan UI (tombol, navigasi, dsb).

### 🔤 Custom Fonts
- Dikonfigurasi di `src/lib/fonts.ts` menggunakan **`next/font`** untuk loading font yang dioptimalkan tanpa layout shift.

### 📄 Halaman Publik (Site)

| Route | Halaman |
|---|---|
| `/` | Beranda |
| `/produk` | Halaman Produk |
| `/promo` | Halaman Promo |
| `/berita` | Halaman Berita |
| `/kontak` | Halaman Kontak |
| `/tentang-kami` | Halaman Tentang Kami |

### 🔐 Halaman Admin

| Route | Fungsi |
|---|---|
| `/admin/login` | Halaman login admin |
| `/admin` | Dashboard admin |
| `/admin/produk` | Kelola produk |
| `/admin/promo` | Kelola promo |
| `/admin/berita` | Kelola berita |
| `/admin/kontak` | Lihat pesan kontak masuk |
| `/admin/pengaturan` | Pengaturan situs |

---

## ⚙️ BACKEND

### 🛣️ Next.js API Routes
Backend diimplementasikan menggunakan **API Routes** bawaan Next.js di folder `src/app/api/`.

| Endpoint | Fungsi |
|---|---|
| `POST /api/kontak` | Menerima & memproses formulir kontak, kirim email via Resend |
| `POST /api/revalidate` | Revalidate cache halaman tertentu (ISR) |

### ⚡ Next.js Server Actions
- Diimplementasikan di folder `src/actions/`
- Digunakan untuk operasi CRUD dari panel admin (tambah, edit, hapus produk/berita/promo, dll) secara langsung dari Server Components tanpa perlu membuat endpoint API terpisah.

---

## 🗄️ DATABASE & BACKEND-AS-A-SERVICE

### 🟢 Supabase
Supabase adalah BaaS (Backend-as-a-Service) berbasis PostgreSQL yang menjadi inti backend proyek ini.

**Fitur Supabase yang digunakan:**

| Fitur | Keterangan |
|---|---|
| **PostgreSQL** | Database relasional utama untuk menyimpan semua data (produk, berita, promo, kontak, pengaturan) |
| **Auth** | Autentikasi admin menggunakan Supabase Auth (email + password) |
| **Storage** | Penyimpanan file/gambar (foto produk, banner, dll) |
| **Row Level Security (RLS)** | Keamanan akses data di level database — setiap baris data memiliki kebijakan akses tersendiri |

**Konfigurasi Supabase Client:**

| File | Kegunaan |
|---|---|
| `lib/supabase/browser.ts` | Client Supabase untuk komponen client-side |
| `lib/supabase/server.ts` | Client Supabase untuk Server Components |
| `lib/supabase/admin.ts` | Client Supabase dengan hak admin (service role) |
| `lib/supabase/middleware.ts` | Middleware untuk sinkronisasi sesi auth |
| `lib/supabase/media.ts` | Helper untuk Supabase Storage |
| `lib/supabase/config.ts` | Konfigurasi environment variables |

**Paket:**
- `@supabase/supabase-js` `^2.110.2`
- `@supabase/ssr` `^0.12.0` — integrasi Supabase dengan SSR Next.js

### 🗃️ Database Schema
Skema database didefinisikan di:
- **`supabase/migrations/0001_init.sql`** — Migrasi awal: pembuatan semua tabel & kebijakan RLS
- **`supabase/seed.sql`** — Data awal untuk mengisi database saat development

---

## 📧 EMAIL

### ✉️ Resend
- **Versi:** `^6.17.2`
- Layanan pengiriman email transaksional.
- Digunakan untuk mengirimkan notifikasi email ketika ada pengunjung yang mengisi formulir kontak.
- Dikonfigurasi di `src/lib/email.ts`.

---

## ✅ VALIDASI DATA

### 🛡️ Zod
- **Versi:** `^4.4.3`
- Library validasi skema TypeScript-first.
- Digunakan di `src/lib/validators/` untuk memvalidasi input dari form (kontak, produk, dll) sebelum diproses oleh server.

---

## 🔐 KEAMANAN

### 🔒 Security Headers
Diimplementasikan di `src/lib/security/csp.ts` dan diterapkan lewat `next.config.ts`.

| Header | Fungsi |
|---|---|
| `Content-Security-Policy (CSP)` | Mencegah XSS — dikonfigurasi per-route dengan nonce untuk `/admin` |
| `X-Frame-Options` | Mencegah Clickjacking |
| `X-Content-Type-Options` | Mencegah MIME sniffing |
| `Referrer-Policy` | Mengontrol informasi referrer |
| `Permissions-Policy` | Membatasi akses ke fitur browser (kamera, mikrofon, dll) |
| `X-Powered-By` | **Dinonaktifkan** — tidak membocorkan informasi stack |

### 🚦 Rate Limiting
- Diimplementasikan secara custom di `src/lib/rate-limit.ts`
- Melindungi endpoint `/api/kontak` dari spam dan penyalahgunaan.

### 🔑 Middleware Auth
- `src/lib/supabase/middleware.ts` + `src/proxy.ts`
- Menjaga agar halaman `/admin` hanya bisa diakses oleh user yang sudah login.
- CSP nonce di-generate dinamis per-request untuk halaman admin.

### 🛡️ Row Level Security (RLS)
- Diverifikasi oleh script `scripts/verify-rls.ts`
- Memastikan setiap tabel database memiliki kebijakan akses yang benar.

---

## 🛠️ DEV TOOLS & KUALITAS KODE

| Alat | Versi | Kegunaan |
|---|---|---|
| **ESLint** | `^9` | Linting kode JavaScript/TypeScript |
| **eslint-config-next** | `16.2.10` | Aturan ESLint khusus Next.js |
| **TypeScript** | `^5` | Type checking statis |
| **tsx** | `^4.23.0` | Menjalankan file TypeScript langsung (untuk scripts) |
| **Lighthouse** | `^12.8.2` | Audit performa, aksesibilitas, SEO |
| **PostCSS** | `^8.5.16` | Prosesor CSS untuk Tailwind |

### 📜 Scripts Tersedia

```bash
npm run dev              # Jalankan server development
npm run build            # Build produksi
npm run start            # Jalankan server produksi
npm run lint             # Cek linting kode
npm run typecheck        # Cek TypeScript tanpa build
npm run preflight        # Jalankan semua pengecekan pra-deploy
npm run verify:rls       # Verifikasi kebijakan RLS Supabase
npm run verify:contact   # Verifikasi endpoint kontak
npm run verify:headers   # Verifikasi security headers
npm run assert:lighthouse # Audit Lighthouse
npm run audit:ci         # Audit keamanan npm packages
```

---

## 🌐 SEO & METADATA

| Fitur | Implementasi |
|---|---|
| **Meta tags & Open Graph** | Dikonfigurasi di `src/lib/seo.ts` |
| **Open Graph Image** | Di-generate dinamis via `opengraph-image.tsx` |
| **Sitemap** | Auto-generate via `sitemap.ts` |
| **Robots.txt** | Auto-generate via `robots.ts` |
| **Analytics** | Dikonfigurasi di `src/lib/analytics.ts` |

---

## 📦 Ringkasan Dependency

### Production Dependencies

```json
{
  "@supabase/ssr": "^0.12.0",
  "@supabase/supabase-js": "^2.110.2",
  "lucide-react": "^1.23.0",
  "next": "16.2.10",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "resend": "^6.17.2",
  "zod": "^4.4.3"
}
```

### Dev Dependencies

```json
{
  "@tailwindcss/postcss": "^4",
  "@types/node": "^20",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "eslint": "^9",
  "eslint-config-next": "16.2.10",
  "lighthouse": "^12.8.2",
  "tailwindcss": "^4",
  "tsx": "^4.23.0",
  "typescript": "^5"
}
```

---

## 🏗️ Arsitektur Ringkas

```
Browser / Pengguna
        │
        ▼
┌───────────────────────────────────┐
│        Next.js 16 (App Router)    │
│                                   │
│  ┌────────────────┐  ┌──────────┐ │
│  │    FRONTEND    │  │ BACKEND  │ │
│  │                │  │          │ │
│  │ • React 19     │  │ • API    │ │
│  │ • Tailwind v4  │  │   Routes │ │
│  │ • TypeScript   │  │ • Server │ │
│  │ • Lucide Icons │  │   Actions│ │
│  └────────────────┘  └────┬─────┘ │
└───────────────────────────┼───────┘
                            │
             ┌──────────────┼──────────────┐
             ▼              ▼              ▼
        ┌─────────┐    ┌────────┐    ┌──────────┐
        │Supabase │    │ Resend │    │   Zod    │
        │         │    │        │    │ Validasi │
        │• PgSQL  │    │ Email  │    │  Data    │
        │• Auth   │    │ Kirim  │    └──────────┘
        │• Storage│    │ Notif. │
        │• RLS    │    └────────┘
        └─────────┘
```

---

*Dokumen ini dibuat berdasarkan analisis kode sumber proyek RAKANPAY.*  
*Terakhir diperbarui: 2026-08-04*
