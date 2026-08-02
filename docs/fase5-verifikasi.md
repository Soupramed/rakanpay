# Fase 5 — Runbook Verifikasi (Security, QA & SEO)

Cara **membuktikan** setiap item Fase 5 sudah benar, bukan sekadar "sudah dikoding".
Kontrolnya sudah ada di kode; dokumen ini adalah urutan uji + kriteria lulus.
Terkait: [roadmap.md](roadmap.md) · [security.md](security.md) · [prd.md](prd.md) · [arsitektur.md](arsitektur.md).

> **Prasyarat lingkungan.** Semua langkah butuh Node + Supabase aktif. Skrip `verify:*`
> membaca `app/.env.local`. Jalankan dari folder `app/`. Uji header & SEO **wajib**
> terhadap build produksi (`next build && next start`) — `next dev` memakai CSP & cache
> yang berbeda, jadi hasilnya tidak mewakili produksi.

---

## 0. Sekali build, lalu jalankan

```bash
cd app
npm ci
npm run preflight                      # cek env mana yang siap (lihat §5/§1)
npm run typecheck && npm run lint      # tak boleh ada error
npm run build                          # harus sukses, tanpa warning metadata
PORT=3210 npm start &                  # server produksi lokal
BASE=http://localhost:3210
```

Semua uji `BASE_URL=...` di bawah menembak server ini.

> **Sudah diotomatiskan.** `.github/workflows/ci.yml` menjalankan typecheck, lint,
> `audit:ci`, build, `verify:headers`, dan Lighthouse pada tiap push/PR ke `main`
> (tanpa secret, mode fallback). `verify:rls` ikut jalan bila secret Supabase diisi
> di repo. Bagian di bawah adalah cara menjalankannya manual + item yang memang
> harus dicek tangan (a11y, lintas-browser, GA4 Realtime, scan eksternal).

---

## 1. Kontrol keamanan (security.md / OWASP Top 10)

### 1a. Header keamanan + CSP + artefak SEO — otomatis
```bash
BASE_URL=$BASE npm run verify:headers
```
Membuktikan (lihat `scripts/verify-headers.ts`):
- **A05** header wajib ada: `X-Content-Type-Options`, `X-Frame-Options: DENY`,
  `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`, dan
  `X-Powered-By` **tidak** terkirim (stack/versi tak bocor).
- **A03/A05** CSP terpasang; directive kunci (`default-src 'self'`, `object-src 'none'`,
  `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`) ada; **tanpa
  `'unsafe-eval'`** di produksi.
- **A01** `/admin` tanpa sesi → redirect; CSP admin memakai **nonce + strict-dynamic**
  dan `script-src` admin **tanpa** `'unsafe-inline'` (profil ketat aktif).
- **SEO** robots melarang `/admin`; sitemap terisi & bebas route privat; setiap
  halaman publik punya canonical + og:image + og:title + JSON-LD.

**Lulus:** `✓ Semua header & artefak SEO lulus.`

### 1b. Row Level Security (A01) — otomatis
```bash
BASE_URL=$BASE npm run verify:rls          # hanya-baca, aman di prod
# uji terkuat (menulis lalu menghapus draft & pesan uji — hindari di prod):
npx tsx scripts/verify-rls.ts --seed
```
Membuktikan: anon key **tidak** bisa membaca berita draft / promo draft / produk
nonaktif / inbox kontak, tulis publik ditolak, dan konten *published* tetap terbaca
(kontrol negatif). Mode `--seed` juga menguji **IDOR** (akses draft via slug langsung).

**Lulus:** `✓ Semua kontrol RLS lulus.` — tanpa satu pun baris `BOCOR`.

### 1c. Form kontak: honeypot + time-trap + rate limit (A04/A05/A07) — otomatis
```bash
BASE_URL=$BASE npm run verify:contact
```
Membuktikan: input buruk → 400 (Zod), bot honeypot & submit < 1.5 dtk dibalas 200
"silent-ok" **tapi tidak tersimpan** di DB, submit manusia tersimpan, dan permintaan
ke-6/menit per IP → **429**. Baris uji dibersihkan otomatis.

**Lulus:** `✓ Semua kontrol form kontak lulus.`

### 1d. Dependency (A06)
```bash
npm run audit:ci        # gagal bila ada kerentanan high/critical
```
**Dependabot sudah disiapkan** (`.github/dependabot.yml`, npm + github-actions, mingguan) —
aktif otomatis begitu repo ada di GitHub. `audit:ci` juga jadi gerbang di CI.

### 1e. Manual / sisi Supabase (tak bisa diotomatiskan dari kode)
- **A02/A07** — Auth: pastikan *Allow new users to sign up* **OFF**; password admin ≥ 12
  char; aktifkan **MFA** bila plan mendukung (akun tunggal = titik kritis).
- **A02** — audit tak ada secret ber-prefix `NEXT_PUBLIC_` selain yang memang publik
  (`SUPABASE_ANON_KEY`, `SITE_URL`, `GA_ID`, `GOOGLE_SITE_VERIFICATION`). Cek cepat:
  `grep -rn "NEXT_PUBLIC_" app/src | grep -iE "service|secret|resend|revalidate"` → **kosong**.
- **A08** — `REVALIDATE_SECRET` terisi; webhook revalidate menolak tanpa secret
  (`curl -i $BASE/api/revalidate` → bukan 200). Branch protection di `main`.
- **A05 eksternal** — scan https://securityheaders.com & Mozilla Observatory setelah domain live.

---

## 2. Aksesibilitas (WCAG 2.1 AA) — prd.md §9

Sudah tertanam di kode; verifikasi:
- **Kontras ≥ 4.5:1** — tautan di atas `surface-2` sengaja pakai `brand-strong`
  (lihat catatan di `(site)/page.tsx`). Cek dengan Lighthouse A11y & axe DevTools.
- **Fokus keyboard terlihat** — `:focus-visible` global (globals.css); **skip link**
  "Lewati ke konten" (layout.tsx). Tab seluruh halaman → fokus selalu kelihatan.
- **`prefers-reduced-motion`** — dihormati menyeluruh (globals.css blok reduce +
  guard di Reveal/CountUp/LiveTransactionStream). Uji: OS "reduce motion" ON →
  tak ada animasi, stream statis.
- **Alt text & label** — gambar `next/image` beralt; form kontak: `label`+`aria-invalid`+
  `aria-describedby`, honeypot `aria-hidden` + `tabIndex=-1`.
- **`lang="id"`** di `<html>`; landmark `main#konten`.

Alat: axe DevTools (0 violations kritis) + keyboard-only walkthrough tiap halaman.

---

## 3. Lighthouse ≥ target (prd.md §9: Perf ≥ 90, SEO & A11y ≥ 95)

`lighthouse` sudah ada di devDependencies.
```bash
# laporan JSON → gerbang skor otomatis:
npx lighthouse $BASE/ --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=lh.json --quiet
npm run assert:lighthouse -- lh.json     # gerbang: SEO/A11y/BestPractices ≥ 95

# atau laporan HTML interaktif untuk audit visual:
npx lighthouse $BASE/ --form-factor=mobile --view
```
Jalankan terhadap **build produksi** untuk beberapa halaman (`/`, `/produk`, `/berita/<slug>`).

**Target lulus:** Performance ≥ 90 · SEO ≥ 95 · Accessibility ≥ 95 · Best Practices ≥ 95.
LCP < 2.5s, CLS < 0.1. (Font self-host, next/image AVIF/WebP, ISR — semua sudah dipasang.)

> `assert:lighthouse` menggagalkan hanya **SEO & Accessibility < 95** (target angka
> prd.md §9). **Performance & Best Practices** dilaporkan sebagai peringatan — skor
> keduanya tak stabil di runner CI. Angka Performance yang mengikat adalah Lighthouse
> **mobile pada build prod/preview**, bukan CI.

---

## 4. SEO artefak — prd.md §9

Otomatis lewat §1a, plus manual:
- `GET $BASE/robots.txt` & `$BASE/sitemap.xml` → benar & bebas route privat.
- **OG** — tempel URL halaman di validator (opengraph.xyz / Facebook Sharing Debugger)
  → gambar & judul muncul. Setiap halaman override `openGraph` **wajib** ikutkan gambar
  bawaan (lihat `lib/seo.ts`) — beranda kini melakukannya.
- **JSON-LD** — tempel HTML/URL ke https://validator.schema.org & Rich Results Test
  → Organization, WebSite, MobileApplication, BreadcrumbList, NewsArticle valid, 0 error.
- **Search Console** — set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (metode HTML tag) **atau**
  verifikasi DNS TXT; daftarkan property & submit `sitemap.xml`. *Butuh domain final
  (prd.md §13) — selesaikan di Fase 6.*

---

## 5. Google Analytics 4 + konversi — prd.md §5.1, §10

- Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` (kosong = GA tak dimuat; itu memang perilaku dev).
- GA hanya dimuat di situs publik, **tidak** di `/admin` (Analytics ada di `(site)` layout,
  bukan root — supaya tak menabrak CSP nonce admin & tak melacak admin).
- **Uji Realtime**: buka situs, klik CTA "Download" (Play Store), klik "WhatsApp/Telegram CS",
  submit form kontak → di GA4 **Realtime** muncul event `click_download`, `click_cs`
  (dengan `channel`), `contact_submit`. Parameter `location` menandai posisi CTA.
- **UTM ke Play Store** — semua tautan store dibubuhi `utm_source=website&utm_medium=referral&
  utm_campaign=rakanpay_web&utm_content=<posisi>` (lihat `storeUrl()`). Cek href salah satu
  tombol unduh. Install dari web akan terlacak di Play Console → Acquisition.

---

## 6. Lintas-browser & device — prd.md §9

Uji manual di Chrome, Safari, Edge, Firefox terkini + Android WebView:
- Lebar **375 / 768 / 1024 / 1440** → tanpa horizontal scroll.
- Nav, form kontak (sukses/gagal/rate-limit), stream transaksi, gambar, dan admin CRUD.

---

## Yang diselesaikan di penutupan Fase 5

- **Fix:** `<Analytics />` ganda dihapus dari root `layout.tsx` — sebelumnya termuat dua
  kali di halaman publik (event konversi terhitung dobel) **dan** ikut termuat di `/admin`
  (menabrak CSP nonce). Kini hanya di `(site)` layout.
- **Fix:** beranda `/` kini menetapkan `alternates.canonical` + OG sendiri — sebelumnya
  satu-satunya halaman publik tanpa canonical (root layout sengaja tak punya).
- **Hardening (A05):** `poweredByHeader: false` di `next.config.ts` + pemeriksaan
  `x-powered-by` di `verify:headers`.

## Otomasi CI yang disiapkan (Fase 5)

- **`.github/workflows/ci.yml`** — tiap push/PR ke `main`: typecheck · lint · `audit:ci` ·
  build · `verify:headers` · Lighthouse (`assert:lighthouse`). Job `rls` ikut jalan bila
  secret `NEXT_PUBLIC_SUPABASE_URL/ANON_KEY(/SERVICE_ROLE_KEY)` diisi di **Settings →
  Secrets and variables → Actions**; kalau kosong, dilewati (bukan gagal).
- **`.github/dependabot.yml`** — update mingguan npm + github-actions (A06).
- **`npm run preflight`** — cek kesiapan env sebelum verifikasi manual.

## Yang menunggu Fase 6 / lingkungan klien (bukan pekerjaan kode)

- Registrasi **Search Console** & submit sitemap — butuh **domain final** (prd.md §13).
- Aktivasi **GA4 property** nyata + set `NEXT_PUBLIC_GA_ID` di Vercel.
- **MFA** admin (bila plan Supabase mendukung).
- **Branch protection** `main` (review sebelum merge, wajib CI hijau) — A08.
- Scan header eksternal (securityheaders.com / Observatory) setelah HTTPS domain live.
- (Bila spam nyata) naikkan rate limit ke **Upstash Redis** (state bersama antar-instance)
  atau pasang **Cloudflare Turnstile** — lihat `lib/rate-limit.ts` & security.md.

---

## Ceklis exit Fase 5

- [ ] `typecheck` + `lint` + `build` bersih.
- [ ] `verify:headers` lulus (header, CSP publik & admin, robots, sitemap, metadata).
- [ ] `verify:rls` (dan `--seed`) lulus — draft & inbox tak bocor; IDOR ditolak.
- [ ] `verify:contact` lulus — honeypot + time-trap + rate limit + Zod terbukti.
- [ ] `audit:ci` bersih (no high/critical); Dependabot config ada (aktif saat repo di GitHub).
- [ ] CI hijau (`.github/workflows/ci.yml`): check + verify + Lighthouse gate.
- [ ] Lighthouse mobile: Perf ≥ 90, SEO ≥ 95, A11y ≥ 95 (build prod).
- [ ] axe DevTools 0 violation kritis; keyboard-only OK; reduced-motion OK.
- [ ] JSON-LD & OG lolos validator; robots/sitemap benar.
- [ ] GA4 Realtime menerima `click_download` / `click_cs` / `contact_submit`; UTM terpasang.
- [ ] Lintas-browser/device 375–1440 tanpa horizontal scroll.
- [ ] Manual Supabase: sign-up OFF, password kuat, tak ada secret `NEXT_PUBLIC_` bocor.
