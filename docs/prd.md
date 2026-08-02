# PRD — Landing Page & Company Profile RakanPay

| | |
|---|---|
| **Produk** | Website promosi + Company Profile + Admin Panel untuk aplikasi **RakanPay Agen Pulsa & PPOB** |
| **Klien** | RAKAN PONSEL DIGITAL |
| **Tipe** | Marketing site (public) + CMS/Admin (private) |
| **Versi dokumen** | 1.0 |
| **Tanggal** | 2026-07-08 |
| **Status** | Draft untuk disetujui klien |
| **Dokumen terkait** | [desain.md](desain.md) · [arsitektur.md](arsitektur.md) · [roadmap.md](roadmap.md) · [security.md](security.md) |

---

## 1. Ringkasan

RakanPay adalah aplikasi mobile agen pulsa & PPOB (pulsa, paket data, token PLN, BPJS, e-money/e-toll, QRIS toko, deposit instan) milik RAKAN PONSEL DIGITAL. Aplikasi sudah tayang di Play Store (rating 4.6, 128 ulasan, 5K+ unduhan).

Yang dibangun **bukan** aplikasinya, melainkan **situs web untuk mengiklankan aplikasi tersebut**: sebuah landing page yang persuasif + company profile perusahaan, ditambah panel admin agar tim RAKAN PONSEL DIGITAL bisa mengelola konten (produk, berita, promo) sendiri tanpa developer.

**Satu kalimat tujuan:** *Meyakinkan calon agen/pengguna untuk mengunduh RakanPay, sekaligus menampilkan kredibilitas perusahaan dan memberi klien kontrol penuh atas kontennya.*

## 2. Latar Belakang & Masalah

- Aplikasi sudah ada, tetapi **kehadiran web-nya nol.** Calon agen yang mencari "RakanPay" di Google tidak menemukan halaman resmi yang meyakinkan — hanya listing Play Store.
- Persaingan PPOB di Indonesia padat. Kepercayaan (*trust*) adalah faktor pembeli utama: agen menaruh deposit uang nyata, jadi mereka butuh bukti perusahaan kredibel dan responsif.
- Klien butuh **mengganti promo/produk/berita secara mandiri** (promo bulanan, harga, pengumuman gangguan) tanpa harus menghubungi developer tiap kali.

## 3. Tujuan & Sasaran

### 3.1 Tujuan bisnis
1. Menaikkan jumlah **install aplikasi** dari trafik web (target utama konversi).
2. Meningkatkan **kepercayaan** terhadap RAKAN PONSEL DIGITAL sebagai perusahaan resmi.
3. Memberi klien **kemandirian konten** melalui admin panel.

### 3.2 Sasaran / KPI

| KPI | Definisi | Target awal (3 bulan) |
|---|---|---|
| Install-intent CTR | % pengunjung yang klik tombol "Download di Play Store" | ≥ 12% |
| Bounce rate Beranda | | < 45% |
| Lead kontak | Form kontak / klik WhatsApp CS | ≥ 60 / bulan |
| Lighthouse Performance (mobile) | | ≥ 90 |
| Lighthouse SEO & Accessibility | | ≥ 95 |
| Waktu admin publish 1 promo | Dari login sampai tayang | < 3 menit |

## 4. Target Pengguna & Persona

**Situs publik**
- **Persona A — "Agus, calon agen konter."** 28–45 th, punya/mau buka konter pulsa, cek HP di sela kerja. Bahasa: Indonesia. Peduli: harga murah, kecepatan transaksi, deposit aman, CS bisa dihubungi. Skeptis terhadap aplikasi baru → butuh bukti sosial.
- **Persona B — "Rina, reseller rumahan."** 22–35 th, jualan pulsa dari rumah/sosmed, mobile-first (mayoritas akses lewat Android). Peduli: mudah dipakai, promo, komisi.
- **Persona C — "Mitra/investor/vendor"** yang mengecek profil perusahaan. Peduli: legalitas, alamat, kontak resmi.

**Panel admin**
- **Persona D — "Admin RAKAN, non-teknis."** Bisa pakai WhatsApp & Excel, tidak paham kode. Butuh antarmuka CRUD yang sangat jelas, sulit merusak data, dan preview sebelum publish.

## 5. Ruang Lingkup

### 5.1 Termasuk (In scope)
- 6 halaman publik: **Beranda, Produk, Berita, Promo, Tentang Kami, Kontak**.
- Panel admin dengan **CRUD** untuk: Produk, Berita, Promo, dan submission Kontak (baca/kelola).
- Autentikasi admin (login) & manajemen sesi.
- Manajemen media/gambar (upload untuk produk, berita, promo).
- Responsif penuh (mobile-first), SEO dasar, sitemap, Open Graph.
- Form kontak yang mengirim **notifikasi email** ke admin & tersimpan di database.
- Tautan cepat ke Play Store, WhatsApp CS, Telegram.
- **Analytics & tracking konversi install** (Google Analytics 4 + UTM pada tautan ke Play Store).

### 5.2 Tidak termasuk (Out of scope — v1)
- Transaksi/top-up di web (semua transaksi tetap di aplikasi mobile).
- Registrasi/login untuk pengguna publik (agen).
- Sistem pembayaran / deposit di web.
- Multi-bahasa (v1 hanya Bahasa Indonesia; struktur disiapkan agar bisa ditambah nanti).
- Blog dengan komentar publik.
- Aplikasi iOS (aplikasi utama Android; web tetap lintas-platform).

## 6. Struktur Situs & Peta Halaman

```
/ (Beranda)
├── /produk            Daftar produk/layanan (Pulsa, Data, PPOB, QRIS, E-Money, dst.)
│   └── /produk/[slug] Detail kategori/produk
├── /berita            Daftar artikel/pengumuman
│   └── /berita/[slug] Detail berita
├── /promo             Daftar promo aktif
│   └── /promo/[slug]  Detail promo
├── /tentang-kami      Company profile RAKAN PONSEL DIGITAL
└── /kontak            Form + kanal kontak (WA, Telegram, alamat, peta)

/admin                 (private, butuh login)
├── /admin/login
├── /admin             Dashboard ringkas
├── /admin/produk      CRUD produk
├── /admin/berita      CRUD berita
├── /admin/promo       CRUD promo
├── /admin/kontak      Inbox submission kontak
└── /admin/pengaturan  Kontak perusahaan, link Play Store/WA, konten "Tentang Kami"
```

## 7. Kebutuhan Fungsional — Situs Publik

### 7.1 Beranda
- **Hero**: value proposition utama + CTA primer "Download di Play Store" + CTA sekunder "Lihat Produk". Menampilkan elemen khas RakanPay (lihat *signature* di [desain.md](desain.md)).
- **Bukti kepercayaan**: rating 4.6★, 5K+ unduhan, jumlah transaksi/layanan (angka boleh dari data klien).
- **Ringkasan produk unggulan**: Pulsa & Paket Data, PPOB (PLN/BPJS/PDAM), QRIS Toko, E-Money & E-Toll, Deposit Instan.
- **Alasan memilih RakanPay**: harga hemat, transaksi instan & aman, CS 24 jam (WhatsApp/Telegram).
- **Cuplikan promo terbaru** (menarik dari data promo aktif).
- **Cuplikan berita terbaru**.
- **CTA penutup** + link store.
- Semua daftar (produk/promo/berita) diambil dari data yang dikelola admin.

### 7.2 Produk
- Grid/daftar kategori layanan dengan ikon, judul, deskripsi singkat.
- Filter/kategori (mis. Pulsa, Data, Tagihan, QRIS, E-Money).
- Halaman detail `/produk/[slug]`: penjelasan, keunggulan, cara pakai, CTA download.
- Data 100% dari admin (bukan hardcode).

### 7.3 Berita
- Daftar artikel (judul, ringkasan, tanggal, thumbnail, kategori/tag).
- Pagination atau "muat lebih banyak".
- Detail `/berita/[slug]`: konten kaya (heading, gambar, list), tanggal terbit, tombol bagikan, artikel terkait.
- Status **draft/published** dari admin; hanya *published* tampil di publik.

### 7.4 Promo
- Daftar promo aktif dengan periode berlaku (mulai–berakhir), badge status.
- Promo **kedaluwarsa otomatis tersembunyi** dari publik berdasarkan tanggal berakhir.
- Detail promo: syarat & ketentuan, kode/mekanisme, CTA.

### 7.5 Tentang Kami
- Profil RAKAN PONSEL DIGITAL: cerita singkat, visi/misi, nilai, legalitas (jika ada), tim/kontak, alamat.
- Konten dapat diedit dari `/admin/pengaturan`.

### 7.6 Kontak
- Form: nama, no. HP/WhatsApp, email (opsional), pesan. Validasi + anti-spam (lihat [security.md](security.md)).
- Kanal langsung: tombol WhatsApp CS, Telegram, email, alamat + peta.
- Submission tersimpan di DB & memicu **notifikasi email** ke admin.
- State jelas: loading → sukses/gagal, dengan pesan pemulihan.

## 8. Kebutuhan Fungsional — Panel Admin (CRUD)

Prinsip: **mudah, aman, sulit merusak data.** Untuk persona non-teknis (D).

### 8.1 Umum
- Login (email + password) via Supabase Auth; **hanya satu akun admin** — tanpa registrasi publik, tanpa multi-peran di v1.
- Logout, sesi kedaluwarsa, proteksi seluruh route `/admin/*`.
- Setiap entitas: **daftar (list) → buat → edit → hapus (soft delete/konfirmasi) → publish/unpublish**.
- Preview sebelum publish. Autosave draft pada form panjang.
- Upload gambar dengan validasi tipe & ukuran, kompresi/optimasi otomatis.
- Rich text editor sederhana untuk berita/promo (bold, list, heading, gambar, link).
- Undo untuk aksi hapus (toast "Batalkan").

### 8.2 Entitas & field (ringkas)

| Entitas | Field inti |
|---|---|
| **Produk** | judul, slug, kategori, ikon/gambar, deskripsi singkat, konten detail, urutan tampil, status (aktif/nonaktif) |
| **Berita** | judul, slug, thumbnail, ringkasan, konten (rich), kategori/tag, tanggal terbit, status (draft/published), penulis |
| **Promo** | judul, slug, banner, deskripsi, S&K, kode (opsional), tanggal mulai, tanggal berakhir, status |
| **Kontak (inbox)** | nama, whatsapp, email, pesan, tanggal, status (baru/dibaca/selesai) — *read & update status saja, tidak dibuat manual* |
| **Pengaturan** | link Play Store, no. WhatsApp CS, Telegram, email, alamat, koordinat peta, konten "Tentang Kami", angka bukti sosial (rating/unduhan) |

### 8.3 Dashboard admin
- Ringkasan: jumlah produk aktif, berita published, promo berjalan, kontak baru (belum dibaca).
- Shortcut "Tambah promo", "Tambah berita".

## 9. Kebutuhan Non-Fungsional

| Aspek | Target |
|---|---|
| **Performa** | Lighthouse mobile ≥ 90; LCP < 2.5s; CLS < 0.1; gambar WebP/AVIF + lazy-load |
| **Responsif** | Mobile-first, uji di 375 / 768 / 1024 / 1440; tanpa horizontal scroll |
| **Aksesibilitas** | WCAG 2.1 AA: kontras ≥ 4.5:1, fokus keyboard terlihat, alt text, `prefers-reduced-motion` dihormati |
| **SEO** | Metadata per halaman, Open Graph/Twitter card, sitemap.xml, robots.txt, data terstruktur (Organization, BreadcrumbList, Article) |
| **Keamanan** | Mengacu ke [security.md](security.md) (OWASP Top 10) |
| **Kompatibilitas** | Chrome/Safari/Edge/Firefox terkini; Android WebView (mayoritas trafik mobile) |
| **Ketersediaan** | Hosting Vercel (CDN global); target uptime ≥ 99.9% |
| **Maintainability** | TypeScript, komponen reusable, design tokens, dokumentasi konten admin |
| **Skalabilitas konten** | Ratusan berita/produk tanpa penurunan performa (ISR + pagination) |

## 10. Metrik Keberhasilan (diukur pasca-launch)
- Peningkatan install dari referral web (UTM ke Play Store).
- CTR CTA store & klik WhatsApp CS.
- Jumlah & kualitas lead dari form kontak.
- Skor Lighthouse & Core Web Vitals hijau di Search Console.
- Adopsi admin: klien berhasil publish promo/berita mandiri.

## 11. Asumsi & Ketergantungan
- Konten awal (teks profil, logo, foto, angka bukti sosial, link resmi) disediakan klien.
- Aset brand (logo RakanPay, warna resmi) tersedia dari klien.
- Domain & akun (Vercel, Supabase) disediakan/di-transfer ke klien.
- Nomor WhatsApp/Telegram CS aktif dan resmi.

## 12. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Konten dari klien terlambat | Jadwal mundur | Pakai konten placeholder yang jelas; kunci deadline konten di roadmap |
| Admin non-teknis kesulitan | Konten tidak terurus | UX admin sangat sederhana + panduan singkat + video walkthrough |
| Spam form kontak | Inbox penuh | Rate limit + honeypot + (opsional) CAPTCHA — lihat security.md |
| Klaim/angka menyesatkan | Risiko kepercayaan/hukum | Semua klaim (rating, unduhan) harus dari sumber resmi/terverifikasi |

## 13. Keputusan & Pertanyaan Terbuka

### Sudah diputuskan (2026-07-08)
1. **Admin: satu akun saja.** Tanpa multi-admin/multi-peran di v1. Registrasi publik dimatikan.
2. **Notifikasi kontak: email saja** (tanpa WhatsApp/Telegram untuk notifikasi).
3. **Analytics aktif:** Google Analytics 4 + tracking konversi install (UTM ke Play Store).

### Masih terbuka
4. Apakah ada data legalitas (NIB/PT) yang ingin ditampilkan di Tentang Kami?
5. Domain final yang akan dipakai?
