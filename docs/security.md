# Security — RakanPay Web (OWASP Top 10)

Panduan keamanan dipetakan ke **OWASP Top 10 (2021)** untuk stack **Next.js · Vercel · Supabase**. Terkait: [arsitektur.md](arsitektur.md) · [prd.md](prd.md)

**Model ancaman singkat:** situs marketing publik + panel admin. Aset bernilai: kredensial admin, inbox kontak (data pribadi calon agen), integritas konten (agar tak ada defacement/promo palsu yang menipu agen). Tidak ada transaksi uang di web (itu di aplikasi), sehingga permukaan serang lebih kecil — fokus utama: **otorisasi data (RLS), auth admin, dan input publik (form kontak)**.

---

## A01:2021 — Broken Access Control ⚠️ *prioritas tertinggi*

**Risiko di sini:** pengunjung membaca data non-published/inbox kontak; user biasa mengakses fungsi admin; akses langsung ke API Supabase menembus UI.

**Kontrol:**
- **Row Level Security (RLS) aktif di SEMUA tabel** — otorisasi utama ada di database, bukan hanya di UI (arsitektur.md §5). Anon key hanya bisa `SELECT` baris yang memenuhi syarat publik; `contact_messages` & `profiles` tanpa akses baca publik.
- Proteksi `/admin/*` di dua lapis: **proxy** (edge, `src/proxy.ts`) + cek sesi & `role` di `admin/layout.tsx`, **dan** RLS di DB. Jangan andalkan hanya "sembunyikan link".
- **Service-role key server-only** — tidak pernah dikirim ke browser (hanya di Route Handler/Server Action).
- Server Action & Route Handler **selalu** cek `auth.getUser()` + role sebelum mutasi.
- Kontrol kepemilikan slug/ID: verifikasi entitas ada & boleh diakses (cegah **IDOR**).
- Default deny: policy baru = tolak, buka akses secara eksplisit.

**Uji:** panggil endpoint Supabase dengan anon key untuk baris draft/inbox → harus kosong/ditolak. Akses `/admin` tanpa login → redirect.

---

## A02:2021 — Cryptographic Failures

**Kontrol:**
- **HTTPS di mana-mana** (otomatis Vercel), HSTS via header.
- Password admin **tidak pernah** kita simpan sendiri — dikelola Supabase Auth (hashing bcrypt/scrypt di sisi Supabase).
- Rahasia (`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `REVALIDATE_SECRET`) hanya di env server Vercel; **tidak** di repo, **tidak** di prefix `NEXT_PUBLIC_`.
- Cookie sesi: `HttpOnly`, `Secure`, `SameSite=Lax`.
- Tidak menaruh data sensitif di localStorage.
- Data pribadi kontak minimal (nama, WA, email, pesan) — kumpulkan seperlunya.

---

## A03:2021 — Injection

**Risiko:** SQL injection, XSS lewat konten rich (berita/promo) dan input form.

**Kontrol:**
- **SQL:** akses lewat Supabase client/PostgREST yang ter-parameterisasi. Bila ada SQL/RPC kustom, gunakan parameter — tanpa string concatenation.
- **XSS:** React meng-escape output secara default. Untuk konten rich text (Tiptap) yang dirender sebagai HTML, **sanitasi** di server sebelum simpan/ render (mis. `sanitize-html`/DOMPurify) — whitelist tag/atribut. Hindari `dangerouslySetInnerHTML` atas HTML tak tersanitasi.
- **Content Security Policy (CSP)** ketat via header untuk membatasi sumber script (mengurangi dampak XSS).
- Validasi & normalisasi semua input (Zod) di server, bukan hanya klien.

---

## A04:2021 — Insecure Design

**Kontrol (keamanan sejak desain):**
- Prinsip **least privilege**: peran `admin`/`editor`, anon publik read-only terbatas.
- **Registrasi publik dimatikan** — akun admin hanya via invite/manual.
- Alur kontak dirancang tahan spam sejak awal: honeypot + rate limit + validasi (lihat A05/A07).
- Batasi permukaan: tak ada endpoint mutasi tanpa auth; tak ada fitur upload publik.
- Threat modeling ringan didokumentasikan (bagian ini) & ditinjau tiap penambahan fitur.

---

## A05:2021 — Security Misconfiguration

**Kontrol:**
- **HTTP security headers** (via `next.config`/`proxy.ts`):
  - `Content-Security-Policy` (default-src 'self'; allowlist eksplisit: Supabase, Vercel, dan **Google Analytics** — `www.googletagmanager.com`, `www.google-analytics.com`)
  - `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
    `X-Frame-Options: DENY` / `frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal.
- **Nonaktifkan** pesan error detail ke publik; log detail hanya di server.
- Env terpisah dev/preview/prod; kredensial berbeda per environment.
- Supabase: RLS ON default, `anon` role minimal, matikan ekstensi/endpoint tak terpakai.
- Storage bucket: kebijakan akses eksplisit (privat + signed URL untuk draft).
- Tidak ada endpoint debug/`.env`/source map sensitif ter-expose di produksi.
- Uji header dengan securityheaders.com / Mozilla Observatory.

---

## A06:2021 — Vulnerable & Outdated Components

**Kontrol:**
- Pin versi dependency; update rutin.
- **`npm audit`** + **Dependabot/Renovate** untuk PR update otomatis.
- Minimalkan dependency (terutama yang menyentuh HTML/markdown/upload).
- Pantau advisory Next.js & Supabase; terapkan patch keamanan segera.
- CI gagal bila ada kerentanan `high`/`critical` pada dependency langsung.

---

## A07:2021 — Identification & Authentication Failures

**Konteks:** hanya ada **satu akun admin** dan registrasi publik dimatikan. Ini memperkecil permukaan serang (tak ada jalur bikin akun), tapi menjadikan akun itu **single point of failure** — kompromi satu kredensial = kendali penuh CMS. Karena itu proteksi akun ini diperketat.

**Kontrol (akun admin):**
- Supabase Auth email/password; **kebijakan password kuat** (min 12 char, cek daftar bocor bila memungkinkan).
- **MFA/2FA wajib diprioritaskan** — karena akun tunggal, ini pertahanan terpenting.
- Registrasi & sign-up publik **dimatikan** di Supabase; akun dibuat sekali secara manual.
- **Rate limiting / lockout** pada login (Supabase Auth + rate limit tambahan di edge) untuk cegah brute force/credential stuffing.
- **MFA/2FA** untuk admin (aktifkan bila plan Supabase mendukung) — sangat disarankan.
- Sesi: expiry wajar, refresh aman, **logout** membatalkan sesi; cookie `HttpOnly/Secure/SameSite`.
- Tidak ada kredensial default; reset password lewat alur Supabase (token kedaluwarsa).
- Anti-enumerasi: pesan login generik ("email atau password salah").

---

## A08:2021 — Software & Data Integrity Failures

**Kontrol:**
- Deploy hanya dari repo terpercaya via pipeline Vercel; branch protection di `main` (review sebelum merge).
- **Webhook revalidate** dilindungi `REVALIDATE_SECRET` (verifikasi signature/secret) — cegah pihak luar memicu/menyalahgunakan.
- Dependency dari registry resmi; lockfile di-commit (`package-lock.json`) untuk build reproducible.
- Tidak memuat script pihak ketiga tak tepercaya; bila perlu, SRI/kunci sumber di CSP.
- Migrasi DB tersimpan & ditinjau (`supabase/migrations`), bukan perubahan skema manual tanpa jejak.

---

## A09:2021 — Security Logging & Monitoring Failures

**Kontrol:**
- Log event penting **di server**: login admin (sukses/gagal), mutasi konten, submit kontak, error Route Handler.
- Vercel logs + Supabase logs; (opsional) **Sentry** untuk error tracking.
- Alert untuk lonjakan gagal-login / error 5xx / spam form.
- Jangan log data sensitif mentah (password, token) di log.
- Simpan cukup jejak untuk investigasi (timestamp, actor, aksi) — hindari PII berlebih.

---

## A10:2021 — Server-Side Request Forgery (SSRF)

**Risiko rendah** (tidak ada fitur "fetch URL dari input user"). Tetap:
- Jangan pernah fetch URL yang berasal dari input pengguna tanpa allowlist.
- Integrasi keluar (Resend, dsb.) memakai endpoint tetap & tepercaya.
- Bila kelak ada fitur import/embed dari URL: allowlist domain, blok IP internal/metadata (169.254.x.x), timeout, tanpa follow redirect ke internal.

---

## Kontrol lintas-topik untuk form kontak (permukaan publik utama)

Form kontak adalah satu-satunya input tulis dari publik → perlakukan sebagai zona berisiko:
- **Validasi server (Zod)** + batas panjang field.
- **Honeypot** field tersembunyi + cek waktu isi (bot terlalu cepat).
- **Rate limiting** per IP (mis. Upstash/edge) — mis. maks 5/menit.
- **CAPTCHA** (Cloudflare Turnstile) bila spam berlanjut.
- **Sanitasi** sebelum tampil di admin (cegah stored XSS ke dashboard admin).
- Insert via **service-role di server**, bukan dari browser; simpan IP/UA untuk audit anti-abuse (perhatikan privasi).

---

## Checklist rilis keamanan (Fase 5 roadmap)

> Prosedur uji lengkap tiap item ada di **[fase5-verifikasi.md](fase5-verifikasi.md)**.
> `[x]` = terpasang & teruji di repo. `(env)` = butuh konfigurasi Supabase/Vercel klien.

- [x] RLS aktif & teruji di semua tabel (draft & inbox tak bocor ke anon) — `verify:rls`.
- [x] `/admin/*` terproteksi proxy + layout guard + RLS.
- [x] Service-role key & semua secret hanya di env server (tak ada rahasia ber-`NEXT_PUBLIC_`).
- [x] Security headers + CSP terpasang & teruji — `verify:headers`; **`(env)` scan eksternal setelah domain live**.
- [x] Rich content dirender sebagai blok terketik; `dangerouslySetInnerHTML` hanya untuk JSON-LD (di-escape).
- [x] Rate limit + honeypot + cek-waktu di form kontak, teruji — `verify:contact` (CAPTCHA opsional bila spam berlanjut).
- [x] Login admin: lockout/rate limit (5/15 mnt) + pesan generik ("email atau password salah"). **`(env)` password policy & MFA di Supabase Auth.**
- [x] Cookie `HttpOnly/Secure/SameSite` (Supabase SSR) + HSTS header; **HTTPS otomatis Vercel `(env)`**.
- [x] `npm run audit:ci` (gagal bila high/critical) — gerbang di CI. Dependabot disiapkan (`.github/dependabot.yml`), aktif otomatis saat repo di GitHub.
- [x] Webhook revalidate terlindungi `REVALIDATE_SECRET`.
- [x] Logging event penting (login sukses/gagal, submit kontak, error) di server; tanpa PII/secret.
- [x] Uji IDOR: draft via slug langsung / entitas lain → ditolak — `verify:rls --seed`.

**Hardening penutup Fase 5:** `X-Powered-By` dimatikan (`poweredByHeader: false`); GA4 tidak
lagi termuat di `/admin` (menabrak CSP nonce) dan tak lagi ganda di situs publik.
