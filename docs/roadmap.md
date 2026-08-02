# Roadmap — RakanPay Web

Rencana pengerjaan bertahap. Terkait: [prd.md](prd.md) · [desain.md](desain.md) · [arsitektur.md](arsitektur.md) · [security.md](security.md)

- **Mulai (asumsi):** Senin, 2026-07-13
- **Estimasi total:** ~7 minggu (6 minggu build + 1 minggu buffer/QA)
- **Tim asumsi:** 1 fullstack dev (+ input konten dari klien). Sesuaikan durasi bila tim berbeda.

> Tanggal bersifat rencana; kunci utama adalah **urutan** dan **exit criteria** tiap fase.

---

## Ikhtisar fase

| Fase | Fokus | Durasi | Perkiraan tanggal |
|---|---|---|---|
| 0 | Discovery & Fondasi | 3 hari | 13–15 Jul 2026 |
| 1 | Design System & UI Kit | 4 hari | 16–21 Jul 2026 |
| 2 | Situs Publik (6 halaman) | 1.5 minggu | 22 Jul–1 Agu 2026 |
| 3 | Backend & Admin CMS | 1.5 minggu | 3–13 Agu 2026 |
| 4 | Integrasi, Motion & Polish | 1 minggu | 14–20 Agu 2026 |
| 5 | Security, QA & SEO | 4 hari | 21–26 Agu 2026 |
| 6 | Launch & Handover | 2 hari | 27–28 Agu 2026 |

**Milestone besar:** M1 UI disetujui (akhir Fase 1) · M2 Situs publik demo (akhir Fase 2) · M3 Admin CRUD berfungsi (akhir Fase 3) · M4 Go-Live (Fase 6).

---

## Fase 0 — Discovery & Fondasi (13–15 Jul)
**Tujuan:** menyiapkan pijakan teknis & konten.
- [ ] Finalisasi PRD & jawab *Pertanyaan Terbuka* (prd.md §13) bersama klien.
- [ ] Kumpulkan aset brand: logo, warna resmi, screenshot app, angka bukti sosial, link Play Store, kontak WA/Telegram, alamat.
- [ ] Setup repo, Next.js + TypeScript + Tailwind, ESLint/Prettier.
- [ ] Setup project Supabase + Vercel (dev/preview/prod) + env vars.
- [ ] Skema DB awal + migrasi + RLS dasar.

**Exit criteria:** proyek jalan lokal & ter-deploy "hello world" ke Vercel; Supabase terhubung; daftar konten dari klien lengkap (atau placeholder disepakati).

## Fase 1 — Design System & UI Kit (16–21 Jul) · **M1**
**Tujuan:** mengunci bahasa visual sebelum bangun halaman.
- [ ] Implement design tokens (warna, tipografi, spacing, gerak) dari [desain.md](desain.md).
- [ ] Komponen inti: Button, Card, Badge, Input/Form, Navbar, Footer.
- [ ] Bangun **signature "Live Transaction Stream"** sebagai proof-of-concept.
- [ ] Hero Beranda versi statis → review bersama klien.

**Exit criteria:** Klien menyetujui arah visual (hero + UI kit). Screenshot 375/768/1440 dilampirkan.

## Fase 2 — Situs Publik (22 Jul–1 Agu) · **M2**
**Tujuan:** semua halaman publik selesai (data masih dummy/statis).
- [ ] Beranda lengkap (semua section).
- [ ] Produk (list + detail) & Berita (list + detail) & Promo (list + detail).
- [ ] Tentang Kami & Kontak (UI form, belum tersambung backend).
- [ ] Responsif penuh + navigasi + state kosong.

**Exit criteria:** Seluruh halaman publik dapat dijelajahi di preview URL; lolos cek responsif dasar.

## Fase 3 — Backend & Admin CMS (3–13 Agu) · **M3** ✅
**Tujuan:** klien bisa kelola konten sendiri; situs publik menarik data nyata.
- [x] Auth admin (**satu akun**, registrasi off) + proteksi `/admin/*` (proxy + RLS).
- [x] CRUD Produk, Berita, Promo (list/create/edit/delete + publish/draft + preview).
- [x] Upload gambar ke Supabase Storage + optimasi (kompres WebP di browser).
- [x] Inbox Kontak + form kontak tersambung (insert + notifikasi email Resend).
- [x] Pengaturan (link store, kontak, konten Tentang, bukti sosial).
- [x] Sambungkan halaman publik ke data Supabase + ISR on-demand revalidate.

**Exit criteria:** Admin non-teknis dapat publish 1 promo & 1 berita, langsung tampil di publik dalam < 3 menit.

> Implementasi selesai & lolos build/typecheck. Situs jalan dalam mode fallback
> (konten statis) tanpa env; hidupkan CMS dengan mengikuti [fase3-setup.md](fase3-setup.md).
> Skema/RLS/seed di `app/supabase/`. Verifikasi end-to-end admin butuh kredensial Supabase.

## Fase 4 — Integrasi, Motion & Polish (14–20 Agu)
**Tujuan:** naikkan kualitas rasa & detail.
- [ ] Orkestrasi motion (hero stagger, scroll reveal, hover, count-up) + `prefers-reduced-motion`.
- [ ] Polish tipografi, spacing, micro-interaction, empty/loading/error states.
- [ ] Optimasi gambar (WebP/AVIF, lazy-load), font-display.
- [ ] Copywriting final (headline, CTA, pesan error) — sesuai prinsip copy [desain.md].

**Exit criteria:** Lolos "AI slop test" & lantai kualitas desain.md §9.

## Fase 5 — Security, QA & SEO (21–26 Agu) ✅
**Tujuan:** aman, cepat, ditemukan mesin pencari.
- [x] Terapkan & verifikasi kontrol [security.md](security.md) (OWASP Top 10) — headers+CSP, RLS, form anti-spam; skrip `verify:headers/rls/contact`.
- [x] Audit aksesibilitas (WCAG AA), keyboard nav, kontras — `:focus-visible`, skip link, `prefers-reduced-motion`, kontras `brand-strong`.
- [x] SEO: metadata, OG, sitemap, robots, JSON-LD (Organization/WebSite/MobileApplication/Breadcrumb/Article). *Daftar Search Console: Fase 6 (butuh domain final).*
- [x] Pasang **Google Analytics 4** + event konversi (klik Download, klik CS, submit kontak) + UTM ke Play Store. *Aktif saat `NEXT_PUBLIC_GA_ID` diisi.*
- [x] Uji form + rate limit + honeypot (`verify:contact`). *Lintas-browser/device: uji manual saat preview URL siap.*
- [x] Cek RLS: data non-published & inbox tak bocor ke publik (`verify:rls`, termasuk IDOR).
- [ ] Lighthouse Performance/SEO/Best Practices/A11y ≥ target (prd.md §9) — **jalankan pada build produksi** ([fase5-verifikasi.md](fase5-verifikasi.md) §3).

> Kontrol & artefak selesai di repo; verifikasi runtime (Lighthouse, Search Console,
> GA4 Realtime, lintas-browser) dilakukan terhadap build/preview via
> **[fase5-verifikasi.md](fase5-verifikasi.md)**. Perbaikan penutup: `<Analytics/>` ganda
> dihapus, beranda dapat canonical/OG sendiri, `X-Powered-By` dimatikan.

**Exit criteria:** Semua target KPI teknis hijau; checklist security lulus.

## Fase 6 — Launch & Handover (27–28 Agu) · **M4**
**Tujuan:** go-live & serah terima.
- [ ] Sambungkan domain kustom + HTTPS.
- [ ] Konten produksi final terisi.
- [ ] Transfer kepemilikan akun (Vercel/Supabase/domain) ke klien — lihat [handover.md](handover.md).
- [ ] Panduan admin (dokumen + video singkat) & training singkat.
- [ ] Aktifkan analytics/monitoring.

**Exit criteria:** Situs live di domain resmi; klien mandiri mengelola konten.

---

## Setelah launch (backlog v2 — opsional)
- Dark mode.
- Multi-bahasa (ID/EN).
- Multi-admin dengan peran granular + audit log.
- Blog dengan kategori & pencarian.
- Integrasi WhatsApp Business API untuk notifikasi kontak.
- A/B testing headline hero untuk optimasi konversi install.
- Halaman "Cara Menjadi Agen" + kalkulator komisi.

## Ketergantungan & risiko jadwal
- **Konten klien** adalah jalur kritis Fase 0 & 3 → kunci deadline pengumpulan aset di awal.
- Persetujuan desain (M1) memblokir Fase 2 → jadwalkan review tepat waktu.
- Buffer 1 minggu sudah termasuk untuk revisi & hal tak terduga.
