# Fase 6 — Panduan Transfer Kepemilikan ke Klien

Dokumen ini untuk **Fase 6 (Launch & Handover)**, saat situs go-live dan akun Vercel/Supabase/domain
harus diserahkan ke klien. Terkait: [roadmap.md](roadmap.md) · [prd.md](prd.md) · [fase3-setup.md](fase3-setup.md) · [security.md](security.md).

---

## 0. Pra-syarat sebelum dimulai

Pastikan hal berikut sudah selesai sebelum proses transfer dimulai:

- [ ] **Domain final disepakati** dengan klien (lihat [prd.md](prd.md) §13 #5 — saat ini belum terjawab).
  - Kandidat: `rakanponsel.co.id` (lihat [brand-assets.md](brand-assets.md)).
  - Jika domain `.co.id`: siapkan dokumen **NIB/SK Pendirian PT** dari klien (syarat registrar).
- [ ] **Klien memiliki akun Vercel & Supabase sendiri** dengan email milik klien, BUKAN email developer.
  - Jika klien belum punya: minta klien daftar di https://vercel.com dan https://supabase.com terlebih dahulu.
  - Jika klien lebih suka developer yang atur: developer membuat akun pakai email **klien** (bukan dev), lalu klien segera ubah password & setup 2FA setelah transfer.
- [ ] **Situs sudah go-live** (Fase 5 selesai, tidak ada bug kritis).
- [ ] **Konten produksi final** sudah terisi di admin CMS.
- [ ] **Semua env var telah diverifikasi** di Vercel Production (termasuk database, email, analytics).

---

## A. Domain

### Skenario 1: Domain belum terdaftar

1. Minta klien registrasi domain langsung atas nama mereka di registrar pilihan (GoDaddy, Namecheap, IDRegistrar, dsb.) atau lewat Vercel Domains.
2. Verifikasi bahwa domain terdaftar atas nama **klien**, bukan developer.

### Skenario 2: Domain sudah terdaftar atas nama developer

**Opsi A: Transfer via registrar (lebih aman, ownership jelas)**
1. Login ke registrar lama (tempat domain saat ini terdaftar).
2. Initiate **Authorization Code / EPP Code** untuk domain.
3. Bagikan auth code ke klien (jangan via email biasa — gunakan password manager bersama atau link sekali-lihat).
4. Klien buka registrar tujuan & mulai proses transfer, masukkan auth code.
5. Setujui request perubahan registrant dari registrar lama (email dari registrar ke developer).
6. Setelah transfer selesai (~3–5 hari), verifikasi di registrar baru bahwa **klien adalah registrant resmi**.

**Opsi B: Transfer via Vercel Domains (jika domain didaftarkan lewat Vercel)**
1. Di Vercel Dashboard → Domains → pilih domain.
2. Settings → Transfer → masukkan email akun Vercel klien.
3. Klien terima invite dan confirm di dashboard Vercel mereka.
4. Domain berpindah ke project Vercel klien.

**Opsi C: Delegasi DNS tanpa transfer ownership (temporary workaround)**
- Jika registrar lama & baru bermasalah: konfigurasi domain lama agar nameserver-nya menunjuk ke nameserver provider DNS baru (Vercel/Cloudflare/Supabase).
- Catatan: Ini bukan transfer ownership, hanya perubahan DNS. Developer tetap owner registrar lama — perlu dilakukan transfer ownership setelah situs stabil.

---

## B. Vercel Project

### Setup di sisi klien dulu

1. Klien **sudah membuat akun Vercel** dengan email mereka sendiri (dari Pra-syarat A).
2. Klien perlu menjadi **Owner atau Admin** di organisasi/team Vercel yang akan menerima project.
   - Jika klien solo: tidak perlu org khusus, cukup personal account.

### Transfer project

1. Developer login ke Vercel Dashboard (akun developer).
2. Buka project app (ProyekPAY/RakanPay).
3. **Project Settings** → **Advanced** → **Transfer Project**.
4. Masukkan **email akun Vercel klien** dan klik "Request Transfer".
5. Klien akan terima **email invitation** dari Vercel.
6. Klien **login ke akun Vercel mereka**, buka email invite, dan klik "Accept Transfer".
7. Project berpindah ke akun Vercel klien.

### Verifikasi setelah transfer

- [ ] Login ke Vercel pakai akun klien → pastikan project muncul di dashboard.
- [ ] Buka **Settings** → verifikasi **env vars Production/Preview** tetap ada & benar.
- [ ] Buka **Domains** → verifikasi domain custom terdaftar & status "Valid SSL".
- [ ] Trigger deployment baru dari project klien (klik "Redeploy") → pastikan build berhasil.
- [ ] Developer logout dari akun Vercel mereka & verify project **tidak lagi terlihat** di dashboard personal developer.

---

## C. Supabase Project

### Setup di sisi klien dulu

1. Klien **sudah membuat akun Supabase** dengan email mereka sendiri (dari Pra-syarat A).
2. Klien perlu **membuat Organization** di akun Supabase mereka (optional tapi disarankan untuk keamanan):
   - Dashboard → Organizations → Create Organization (pakai nama klien/perusahaan).
   - Catat **Org Slug** (akan dipakai di step transfer).

### Transfer project

**Opsi A: Developer invite klien ke org saat ini, lalu klien transfer project**
1. Developer login ke Supabase (akun developer).
2. Buka Org saat ini → **Settings** → **Members** → **Invite Member**.
3. Masukkan email klien & set role **Owner**.
4. Klien terima invite email → **Accept** dari akun Supabase klien mereka.
5. Klien login ke Supabase → buka Org yang sama → buka Project.
6. Project Settings → **General** → **Transfer Project** → pilih org/personal klien.
7. Klien confirm transfer.
8. Developer keluar dari org (Org Settings → Members → remove diri sendiri).

**Opsi B: Developer invite klien sebagai Owner ke project, tunggu klien pindah ke org sendiri**
1. Developer: Project Settings → **Members** → **Invite Member** → email klien → role **Owner**.
2. Klien terima & accept invite.
3. Klien bisa sekarang manage project bersama developer (sementara).
4. Setelah stabil, transfer project ke org klien (Opsi A langkah 6–7).

### Verifikasi setelah transfer

- [ ] Login ke Supabase pakai akun klien → pastikan project muncul.
- [ ] Buka **Authentication** → pastikan admin user masih terdaftar & bisa login.
- [ ] Buka **SQL Editor** → jalankan `SELECT COUNT(*) FROM products;` → verifikasi data ada.
- [ ] Buka **Storage** → pastikan bucket `media` ada & file gambar terlihat.
- [ ] Developer logout dari akun Supabase mereka & verify project **tidak lagi terlihat**.

---

## D. Rotasi kredensial pihak ketiga

**PENTING:** Langkah ini dilakukan **SETELAH** transfer Vercel & Supabase selesai (bagian B & C).
Tujuannya agar developer lama tidak lagi tahu kredensial yang aktif.

### 1. Supabase API Keys (anon key & service-role key)

1. Klien login ke Supabase → Project Settings → **API** → **Project API Keys**.
2. **Anon Key** (sudah di client, regenerate jika perlu):
   - Klik icon "rotate" di sebelah anon key saat ini → confirm rotate.
   - Catat anon key **baru** (tampil hanya sekali).
3. **Service Role Key** (server-only, sangat sensitif):
   - Klik icon "rotate" → confirm.
   - Catat key **baru**.
4. Bagikan key baru ke klien via **password manager bersama** (1Password, Bitwarden, dsb.) atau **link sekali-lihat** — jangan email biasa.
5. Update di Vercel:
   - Klien login ke Vercel → Project Settings → **Environment Variables**.
   - Edit `NEXT_PUBLIC_SUPABASE_ANON_KEY` → masukkan value baru → Save.
   - Edit `SUPABASE_SERVICE_ROLE_KEY` → masukkan value baru → Save.
   - Trigger redeploy dari Vercel Dashboard → pastikan build & deploy berhasil.

### 2. Revalidate Secret (webhook internal)

1. Buat string acak baru (min 32 karakter): https://generate-random.org/ atau `openssl rand -base64 32`.
2. Klien update di Vercel → **Environment Variables** → `REVALIDATE_SECRET` → masukkan value baru → Save.
3. (Opsional) Jika ada webhook Supabase Database Webhook untuk ISR:
   - Settings → Database → **Webhooks** → edit webhook yang ada.
   - Update URL dengan secret baru: `POST https://yourdomain.com/api/revalidate?secret=NEW_SECRET`.
   - Save.
4. Trigger redeploy.

### 3. Email transaksional (Resend)

**Opsi A: Klien buat akun Resend sendiri (disarankan)**
1. Klien daftar di https://resend.com pakai email mereka.
2. Di Resend Dashboard klien → **API Keys** → Create API Key.
3. Catat key baru.
4. Bagikan ke klien via password manager.
5. Klien update di Vercel → `RESEND_API_KEY` → value baru → Save.
6. Redeploy.

**Opsi B: Transfer akun Resend (tidak disarankan, Resend tidak support transfer)**
- Resend tidak support transfer akun. Solusi: klien buat akun baru (Opsi A).

**Verifikasi:**
- [ ] Test kirim form kontak di `/kontak` (situs live).
- [ ] Verifikasi email masuk ke inbox klien (sesuai `CONTACT_NOTIFY_EMAIL`).

### 4. Google Analytics 4 (GA4)

1. Klien login ke Google Analytics (pakai Google Account klien).
2. Di GA4 Property (sesuai `NEXT_PUBLIC_GA_ID`) → **Admin** (icon gear, kanan bawah).
3. **Account** → **Account Access Management** → **Invite User**.
4. Masukkan email Google Account klien → role **Editor**.
5. Klien terima invite email → Accept.
6. Developer buka **Account Access Management** → find email developer → **Remove**.
7. Verifikasi: klien login ke GA4 → pastikan bisa lihat data & events tracking aktif.

**Catatan:** `NEXT_PUBLIC_GA_ID` tidak perlu ganti (tetap tracking ke property yang sama).

### 5. Google Search Console (GSC)

1. Klien login ke https://search.google.com/search-console pakai Google Account klien.
2. Jika belum ada property: **Add Property** → domain Anda → follow verifikasi (DNS TXT atau HTML tag).
3. Jika sudah ada property tapi owner-nya developer:
   - Buka property → **Settings** → **Users and Permissions** → **Invite User**.
   - Email Google Account klien → role **Owner**.
   - Klien terima invite → Accept.
   - Developer remove diri: **Users and Permissions** → find email developer → **Remove**.
4. Klien verifikasi bisa akses property.

**Catatan:** `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (meta tag di HTML) tidak perlu ganti.

---

## E. Verifikasi pasca-handover

Jalankan checklist ini setelah semua langkah A–D selesai:

### Akses & ownership
- [ ] Klien login ke **Vercel Dashboard** → project muncul.
- [ ] Klien login ke **Supabase Dashboard** → project muncul.
- [ ] Developer logout & verify project **hilang dari dashboard mereka** (di Vercel & Supabase).

### Fungsionalitas situs
- [ ] Situs live di domain custom → buka di browser → verifikasi SSL valid (kunci hijau di URL bar).
- [ ] Admin login (`/admin/login`) pakai email/password admin user → berhasil.
- [ ] Admin CMS: buat promo/berita baru → publish → cek muncul di publik (`/promo`, `/berita`) dalam < 3 menit.
- [ ] Contact form (`/kontak`) → isi & submit → verifikasi:
  - Message masuk ke inbox `/admin/kontak`.
  - Email notifikasi diterima ke `CONTACT_NOTIFY_EMAIL` (jika Resend diaktifkan).
  - Rate limit jalan (coba submit 6x dalam 1 menit → request 6+ ditolak).

### Analytics & monitoring
- [ ] Google Analytics 4 → buka live view (`Realtime`) → trigger event di situs (klik tombol, submit form) → event tracking muncul di GA4 dalam < 1 menit.
- [ ] Google Search Console → property ownership valid & indexing status OK.

### Keamanan & data
- [ ] Admin user **satu-satunya akun** yang bisa login (registrasi publik OFF).
- [ ] Data non-published (draft berita/promo, inbox private) **tidak visible** di halaman publik.
- [ ] Supabase RLS policies aktif (verifikasi via SQL Editor atau cek `rls_check()` returns true di tabel).
- [ ] `.env.local` developer sudah **dihapus atau tidak dipakai** (setelah migrate env var ke Vercel).

---

## Catatan keamanan

### Environment variables developer lama

- `.env.local` di komputer developer berisi **kredensial lama** (Supabase keys, API keys lama).
- **Setelah rotasi selesai:** developer **hapus file `.env.local`** atau pastikan tidak dipakai lagi.
- Jangan commit `.env.local` (sudah di `.gitignore`, tapi double-check).

### Transfer kredensial ke klien

- **Jangan kirim kredensial via email, WhatsApp, Telegram biasa** — trace tersimpan di server pihak ketiga.
- **Gunakan:**
  - Password manager bersama (1Password, Bitwarden, LastPass) → klien setup account sendiri, developer invite, klien accept & copy credential.
  - Link sekali-lihat (https://onetimesecret.com/) → developer generate link, kirim link ke klien (bukan secret), klien klik & catat credential.
  - Pertemuan tatap muka / video call synchronous → developer baca credential, klien dengarkan & catat; kemudian hangup.

### Akses developer ke project lama

- Setelah handover, **developer tidak lagi punya akses tulis** ke Vercel/Supabase project klien.
- Jika ada bug mendadak atau klien perlu maintenance: klien bisa **re-invite developer sebagai Editor** di akun mereka, lalu remove akses setelah pekerjaan selesai.

---

## Setelah handover final

Saat situs live & kepemilikan berpindah ke klien:

1. **Update dokumentasi klien** (docstring di admin, tutorial video singkat di server klien).
2. **Training admin (opsional):** video walkthrough CRUD berita/promo + troubleshooting kontak form (30 menit).
3. **Setup monitoring** klien:
   - Supabase: enable email alerts untuk failed auth, storage quota, excessive requests.
   - Vercel: enable email alerts untuk failed deployments, usage warnings.
   - Google Analytics: setup email reports mingguan.
4. **Backup & disaster recovery** (opsional tapi disarankan):
   - Klien enable Supabase Point-in-Time Recovery (PITR) jika tier mendukung.
   - Klien schedule regular database exports (manual atau via API).
5. **Dokumentasi operasional klien:**
   - Bagaimana deploy ulang via Vercel (jika perlu).
   - Bagaimana reset password admin (via Supabase Authentication).
   - Kontak support: email developer untuk issue teknis (jika ada SLA maintenance).

---

## Referensi

- [roadmap.md](roadmap.md) Fase 6 — konteks jadwal.
- [prd.md](prd.md) §11 & §13 — keputusan yang sudah final & pertanyaan terbuka.
- [fase3-setup.md](fase3-setup.md) — setup Supabase & credential management.
- [security.md](security.md) — kontrol keamanan yang harus tetap aktif setelah handover.
- [brand-assets.md](brand-assets.md) — domain candidate & aset brand.
