# Desain — RakanPay Landing & Company Profile

> Tujuan dokumen ini: memberi arah visual yang **spesifik, opinionated, dan tidak generik**. Bukan "template biru fintech". Setiap keputusan warna, tipografi, dan gerak diturunkan dari dunia RakanPay: transaksi PPOB yang **instan, ramai, dan bisa dipercaya**.

Terkait: [prd.md](prd.md) · [arsitektur.md](arsitektur.md)

---

## 0. Prinsip & anti-slop (baca dulu)

Web ini mengiklankan aplikasi tempat orang menaruh **uang deposit nyata**. Maka rasa yang dikejar adalah **tenang, presisi, dan terpercaya** — bukan ramai norak. "Mewah/premium" di sini berarti **ruang napas, tipografi rapi, dan detail gerak halus**, bukan gradasi ungu dan emas.

**Yang HARUS dihindari (tanda desain AI generik):**
- ❌ Latar krem/beige "editorial" — ini justru default AI 2026. Kita pakai putih sejuk berhawa biru.
- ❌ *Eyebrow* huruf kapital kecil ber-tracking lebar di atas **setiap** section ("LAYANAN", "KENAPA KAMI").
- ❌ Penanda bernomor 01 / 02 / 03 sebagai hiasan (hanya boleh jika benar-benar urutan langkah).
- ❌ Teks bergradasi (`background-clip:text`).
- ❌ Border aksen di sisi kiri kartu (`border-left` tebal berwarna).
- ❌ Template hero-metric: angka besar + label kecil + 3 stat + aksen gradasi.
- ❌ Grid kartu identik ikon+judul+teks berulang tanpa akhir.
- ❌ Glassmorphism sebagai default dekoratif.
- ❌ Emoji sebagai ikon (pakai SVG: Lucide).

**Yang dikejar:** satu **elemen tanda tangan** yang diingat orang (lihat §5), sisanya tenang dan disiplin.

---

## 1. Konsep besar (the thesis)

**"Bisnis pulsa yang berjalan mulus."**

RakanPay bukan produk yang butuh dijelaskan panjang — ia butuh *terlihat hidup dan bekerja*. Inti PPOB adalah **banyak transaksi kecil yang berhasil, terus-menerus.** Maka hero tidak membuka dengan angka besar yang sombong, melainkan dengan **aliran transaksi yang hidup** (lihat signature) — memberi kesan platform ini sibuk, cepat, dan bisa diandalkan. Itu bukti sosial yang *ditunjukkan*, bukan diklaim.

Nada visual: **fintech Indonesia yang bersih & percaya diri** — rapi seperti dashboard perbankan modern, tapi hangat dan membumi karena audiensnya pemilik konter dan reseller rumahan.

---

## 2. Palet warna

Strategi warna: **Committed** — biru membawa identitas (30–60% permukaan pada section tertentu), sisanya putih sejuk dan disiplin. Biru adalah warna brand RakanPay (logo azure→navy), jadi identitas dipertahankan; kita tidak menambal warna warm "biar hangat".

> Catatan implementasi: gunakan token semantik (CSS variables), bukan hex mentah di komponen. Nilai di bawah sudah dicek agar teks tubuh memenuhi kontras ≥ 4.5:1.

| Token | Hex | Peran |
|---|---|---|
| `--bg` | `#FBFCFE` | Latar utama — putih sejuk berhawa biru (BUKAN krem) |
| `--surface` | `#FFFFFF` | Kartu, panel |
| `--surface-2` | `#EEF3FB` | Section selang-seling / bidang biru sangat muda |
| `--brand` | `#1B63FF` | Biru RakanPay — CTA primer, aksen aktif |
| `--brand-strong` | `#0E43C4` | Hover/pressed tombol, garis tegas |
| `--ink` | `#0E1B2E` | Teks utama (≈15:1 di atas putih) |
| `--ink-muted` | `#516074` | Teks sekunder (≈5:1 di atas putih — aman) |
| `--navy` | `#0A1B36` | Latar section "gelap premium" (footer, band CTA) |
| `--verified` | `#12B981` | **Hanya semantik**: status "Berhasil / Terverifikasi" pada transaksi. Bukan hiasan. |
| `--line` | `#DCE5F2` | Border/hairline halus |

**Aturan pemakaian**
- Aksen `--brand` ≤ ~15% permukaan pada halaman terang; kepekatan penuh hanya di band navy & tombol.
- `--verified` **tidak pernah** dipakai untuk dekorasi — hanya menandai transaksi sukses / centang. Ini menjaga makna warna (agen mengasosiasikan hijau = transaksi jadi).
- Section navy dipakai maksimal 2× per halaman (mis. hero opsional gelap ATAU band CTA + footer) agar terasa mahal, tidak monoton.
- Dark mode: **v1 fokus light mode** (situs marketing siang hari, dilihat di HP di konter). Siapkan token agar dark mode bisa menyusul; jangan sekadar invert.

**Gradasi (dipakai sangat hemat):** *aurora* biru sangat halus (`--brand` → transparan) sebagai cahaya latar di belakang hero, opacity rendah. Bukan gradasi pada teks, bukan pada tombol.

---

## 3. Tipografi

Dipasangkan pada **sumbu kontras**, bukan dua sans yang mirip. Dan dipilih dengan alasan yang membumi ke subjek.

| Peran | Font | Alasan |
|---|---|---|
| **Display / heading** | **Clash Display** (Fontshare) — fallback: Space Grotesk | Grotesk geometris berkarakter; tegas & modern tanpa terasa korporat kaku. Dipakai **hemat**, hanya untuk headline besar. |
| **Body / UI** | **Plus Jakarta Sans** | Dibuat untuk *city branding* Jakarta — pilihan yang **membumi ke keindonesiaan** produk, bukan refleks "Inter". Netral, sangat terbaca di HP. |
| **Angka / nominal** | **JetBrains Mono** (atau Geist Mono), *tabular figures* | PPOB penuh nominal: Rp 5.000 · Rp 10.000 · Rp 100.000. Angka *tabular* membuat daftar harga & aliran transaksi rapi sejajar — keputusan tipografi yang **bermakna**, bukan gaya-gayaan. |

**Skala tipe** (clamp, responsif):
```
Display XL  clamp(2.75rem, 6vw, 4.5rem)   /* hero — ceiling ≤ 6rem, jangan berteriak */
H1          clamp(2rem, 4vw, 3rem)
H2          clamp(1.5rem, 3vw, 2.25rem)
H3          1.375rem
Body        1.0625rem (17px) / line-height 1.6
Body sm     0.9375rem
Caption     0.8125rem
```
**Aturan**
- Letter-spacing display: `-0.02em` (lantai −0.04em; jangan sampai huruf menempel).
- `text-wrap: balance` pada h1–h3; `text-wrap: pretty` pada paragraf panjang.
- Lebar baca 60–75ch (mobile 35–60ch).
- Bobot: heading 600–700, body 400, label 500. Hierarki lewat bobot+ukuran, **bukan warna saja**.

---

## 4. Layout & ritme

- **Grid**: 12 kolom desktop, gutter lega; kontainer `max-width` ~1200px. Mobile 1 kolom, padding tepi 20–24px.
- **Spacing**: skala 4/8 (`8 · 12 · 16 · 24 · 32 · 48 · 64 · 96`). **Variasikan** jarak antar-section untuk ritme — jangan seragam 80px semua.
- **Bukan semua kartu.** Kartu hanya dipakai bila memang afordансi terbaik (mis. daftar promo/berita). Untuk "kenapa RakanPay", pakai layout editorial: teks + ilustrasi/mockup HP berselang, bukan 4 kartu identik.
- **Flexbox untuk 1D, Grid untuk 2D.** Grid responsif tanpa breakpoint: `repeat(auto-fit, minmax(280px,1fr))`.
- **Mockup HP asli** (screenshot dari Play Store) jadi materi visual utama — perlihatkan UI aplikasi yang sesungguhnya, karena itu bukti paling meyakinkan.
- Z-index sebagai skala semantik: `dropdown → sticky → modal-backdrop → modal → toast → tooltip`. Tanpa `9999`.

**Sketsa Beranda (wireframe):**
```
┌───────────────────────────────────────────────┐
│  NAV  logo · Produk Berita Promo Tentang       │
│                      [ Hubungi ] [Download ▸]  │
├───────────────────────────────────────────────┤
│  HERO                                          │
│  Bisnis pulsa yang        ┌──────────────┐     │
│  berjalan mulus.          │  aliran      │  ← SIGNATURE
│  Pulsa, PPOB, QRIS,       │  transaksi   │     │
│  e-Toll — satu aplikasi.  │  live ✓ ✓ ✓  │     │
│  [Download di Play Store] │  (mockup HP) │     │
│  ★4.6 · 5K+ unduhan       └──────────────┘     │
├───────────────────────────────────────────────┤
│  LAYANAN (editorial, teks + mockup berselang)  │
│  Pulsa & Data · PPOB · QRIS Toko · e-Money     │
├───────────────────────────────────────────────┤
│  KENAPA RAKANPAY (bukan 4 kartu identik)       │
│  Harga hemat · Transaksi instan · CS 24 jam    │
├───────────────────────────────────────────────┤
│  PROMO terbaru (kartu) │ BERITA terbaru (list) │
├───────────────────────────────────────────────┤
│  BAND CTA (navy)  "Mulai jualan hari ini"      │
│  [Download] [Chat CS di WhatsApp]              │
├───────────────────────────────────────────────┤
│  FOOTER (navy) — kontak, kanal, alamat, legal  │
└───────────────────────────────────────────────┘
```

---

## 5. Elemen tanda tangan (signature) ⭐

**"Live Transaction Stream" — aliran transaksi yang hidup.**

Sebuah panel di hero (menyatu dengan mockup HP) yang menampilkan **baris-baris transaksi yang bergerak naik perlahan**, seperti transaksi masuk real-time:

```
  Pulsa Telkomsel 50.000      Berhasil ✓   0.8s
  Token PLN 100.000           Berhasil ✓   1.1s
  BPJS Kesehatan              Berhasil ✓   0.6s
  Top-up e-Toll Mandiri       Berhasil ✓   0.9s
  Paket Data XL 10GB          Berhasil ✓   0.7s
```

Kenapa ini kuat & tidak generik:
- **Membumi ke subjek**: inti PPOB memang banyak transaksi kecil yang berhasil. Ini memperlihatkan, bukan mengklaim.
- **Membangun trust** lewat kesan "sibuk & cepat" + kecepatan (0.x detik) + status `Berhasil` hijau (`--verified`).
- **Memakai tabular figures** & mono → rapi, teknis, meyakinkan.
- Menghindari template hero-metric.

**Perilaku:** marquee vertikal lambat, berhenti saat hover, `prefers-reduced-motion` → daftar statis (5 baris terlihat, tanpa animasi). Data contoh realistis (bukan angka sensasional). Beri label kecil "Ilustrasi" bila diperlukan agar jujur.

---

## 6. Motion (halus, sengaja, bukan tempelan)

Filosofi: gerak **melayani makna** (sebab→akibat, kontinuitas), bukan dekorasi. "Simpel" ≠ "tanpa gerak"; artinya sedikit tapi berkualitas.

**Token gerak**
```
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);   /* ease-out-quint, terasa premium */
--dur-micro: 180ms;   /* hover, tap */
--dur-ui:    260ms;   /* state, reveal */
--dur-max:   420ms;   /* transisi section besar */
```
Aturan: ease-**out** untuk masuk, exit ~60–70% durasi masuk. **Tanpa bounce/elastic.** Animasikan hanya `transform`/`opacity` (plus blur/mask bila memang perlu). Jangan animasikan width/height/top/left.

**Katalog gerak (terukur, tidak berlebihan):**

| Momen | Gerak |
|---|---|
| Page-load hero | Stagger: headline (kata per kata, 40ms), lalu CTA, lalu signature fade+slide 12px. Aurora latar naik opacity perlahan sekali. |
| Signature | Marquee transaksi (lihat §5), pause on hover. |
| Scroll reveal | `translateY(16px)` + opacity, ease-out, stagger 50ms per item. **Konten tetap terlihat by default** (reveal menyempurnakan, tidak menyembunyikan) agar tidak blank di reduced-motion / crawler. |
| Hover tombol | Lift halus + shadow naik, 180ms. |
| Hover kartu promo/produk | Scale 1.02 + shadow, mockup di dalam sedikit "hidup". |
| Angka bukti sosial | Count-up sekali saat masuk viewport (hormati reduced-motion → tampil final langsung). |
| Nav sticky | Muncul saat scroll ke atas, background blur tipis + border hairline (fungsional, bukan glass dekoratif). |

**Reduced motion wajib:** setiap animasi punya alternatif `@media (prefers-reduced-motion: reduce)` (crossfade/instan). Marquee → statis. Count-up → nilai akhir. Ini bagian dari lantai kualitas, bukan opsional.

Library: cukup CSS + sedikit **Motion (Framer Motion)** untuk orkestrasi hero & reveal; **Lenis** opsional untuk smooth-scroll halus. Jangan over-engineer.

---

## 7. Komponen kunci

- **Tombol**: primer (isi `--brand`, teks putih), sekunder (outline `--line`, teks `--ink`), ghost. Radius `12px`. State hover/pressed/disabled jelas & konsisten. Tinggi ≥ 44px (touch).
- **Kartu promo**: banner atas, judul, periode berlaku (mono tabular), badge status, CTA. Radius `16px`, shadow lembut berlapis (bukan drop-shadow keras).
- **Kartu berita**: thumbnail, kategori, judul, tanggal, ringkasan. Hover: judul → `--brand`.
- **Ikon**: **Lucide** (stroke 1.75px konsisten). Satu keluarga, satu bobot. Tanpa emoji.
- **Badge**: status (Aktif/Berakhir, Berhasil). Warna semantik + label teks (jangan warna saja).
- **Form (kontak)**: label terlihat (bukan placeholder-only), helper text, validasi on-blur, error di bawah field + fokus otomatis ke field error, tombol submit dengan state loading→sukses/gagal.
- **Footer**: navy, kanal kontak (WA/Telegram), alamat, tautan cepat, badge Play Store, legal.

---

## 8. Foto & aset
- **Mockup HP aplikasi asli** sebagai pahlawan visual (screenshot Play Store yang tersedia).
- Ikon layanan: SVG kustom/Lucide bergaya konsisten.
- Hindari stok foto "orang bisnis jabat tangan" generik. Bila butuh manusia, pilih konteks nyata: konter pulsa, pedagang, transaksi HP.
- Ilustrasi struk/QRIS/e-Toll boleh sebagai motif pendukung yang membumi ke subjek.

---

## 9. Lantai kualitas (checklist sebelum ship)
- [ ] Kontras teks tubuh ≥ 4.5:1; teks besar ≥ 3:1; placeholder ≥ 4.5:1.
- [ ] Fokus keyboard terlihat di semua elemen interaktif (ring 2–3px).
- [ ] `prefers-reduced-motion` dihormati di setiap animasi.
- [ ] Responsif diuji 375 / 768 / 1024 / 1440 — tanpa horizontal scroll, tanpa heading overflow.
- [ ] Touch target ≥ 44px, jarak antar target ≥ 8px.
- [ ] Gambar punya width/height / aspect-ratio (CLS < 0.1), format WebP/AVIF, lazy-load below-the-fold.
- [ ] Hierarki heading berurutan (h1→h6), alt text bermakna.
- [ ] Tidak ada satu pun item dari daftar anti-slop §0.
- [ ] Uji "AI slop test": kalau orang bisa menebak tema+palet hanya dari kategori "web PPOB", revisi. Signature §5 adalah pembeda utama.
