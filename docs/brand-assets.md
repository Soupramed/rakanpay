# Brand Assets — RakanPay / Rakan Ponsel Digital

> Tempat mengumpulkan aset & data resmi klien (Fase 0 — *Kumpulkan aset brand*).
> Sumber nilai di sini akan mengisi tabel `site_settings` (lihat [arsitektur.md](arsitektur.md) §4) dan konten publik.
> Terkait: [prd.md](prd.md) · [desain.md](desain.md) · [arsitektur.md](arsitektur.md)

**Status:** sebagian terisi (2026-07-09). Banyak aset masih menunggu klien — lihat §3.

---

## 1. Data terverifikasi / diberikan klien

| Item | Nilai | Sumber | → field DB |
|---|---|---|---|
| Play Store URL | `https://play.google.com/store/apps/details?id=com.otoreport.rakandigital` | Klien | `site_settings.play_store_url` |
| Package id (Android) | `com.otoreport.rakandigital` | Listing | — |
| Platform aplikasi | **OtoReport** (white-label server pulsa/PPOB; prefix `com.otoreport.*`) | Inferensi dari package id | — |
| Telepon / WA | **+62 853-7305-5427** | Klien | `site_settings.whatsapp` *(perlu konfirmasi: ini nomor CS?)* |
| Email support | **official@rakanponsel.co.id** | Klien | `site_settings.email` |
| Privacy Policy | Ada (tertaut di Play Store) — **URL belum diberikan** | Listing | footer / halaman legal |
| Developer (Play Store) | **MUHAMMAD AZWARI** | Listing | Tentang Kami |
| Email developer | azwar2332@gmail.com | Listing | *internal, jangan tampilkan publik* |
| Negara | Indonesia | Listing | `site_settings.address` (belum lengkap) |

**Petunjuk domain:** email support memakai domain **`rakanponsel.co.id`** → kandidat kuat untuk domain final situs (menjawab *Pertanyaan Terbuka* PRD §13 #5 — perlu konfirmasi klien).

---

## 2. ⚠️ Discrepancy yang perlu diklarifikasi klien

Ini penting karena memengaruhi **nama produk di seluruh copy, logo, metadata/OG, dan sudut "trust"** yang jadi inti PRD.

1. **Nama produk.** Seluruh dokumen memakai **"RakanPay"**, tetapi package id `…rakandigital` dan domain email `rakanponsel.co.id` mengindikasikan nama tayang aplikasi kemungkinan **"Rakan Digital"** / brand **"Rakan Ponsel"**. → *Konfirmasi nama brand kanonik yang harus dipakai di web.*
2. **Entitas / developer.** Play Store mencantumkan **perorangan "Muhammad Azwari"**, sedangkan PRD menyebut klien **"RAKAN PONSEL DIGITAL"**. Untuk "Tentang Kami" & legalitas (trust = faktor beli utama), perlu tahu bentuk badan usaha (PT / CV / perorangan) dan nama resmi. → terkait PRD §13 #4.
3. **Metrik bukti sosial belum terverifikasi di sini.** PRD §1 menyebut rating 4.6★, 128 ulasan, 5K+ unduhan. Live listing **tidak bisa di-fetch** dari environment ini (diblokir kebijakan jaringan). Risiko PRD §12 "klaim/angka menyesatkan" → **angka harus diambil dari sumber resmi sebelum tayang.** Konfirmasi/screenshot dari klien.

---

## 3. Aset yang masih dibutuhkan dari klien (checklist)

**Brand & visual**
- [ ] File **logo** (SVG diutamakan; PNG transparan) — varian terang & gelap/mono.
- [ ] **Warna resmi** brand (hex). Desain saat ini mengasumsikan azure→navy `#1B63FF`/`#0A1B36` ([desain.md](desain.md) §2) — **verifikasi terhadap logo asli**.
- [ ] **Screenshot aplikasi** resolusi tinggi (untuk mockup HP — pahlawan visual, [desain.md](desain.md) §5, §8).
- [ ] Favicon / app icon sumber.

**Konten & kontak**
- [ ] **Angka bukti sosial terverifikasi**: rating, jumlah ulasan, jumlah unduhan, (opsional) jumlah transaksi/mitra.
- [ ] **Alamat usaha** lengkap + titik koordinat peta (`map_lat`, `map_lng`).
- [ ] **Telegram** CS (username/link) — belum ada.
- [ ] Konfirmasi **nomor WhatsApp CS** (apakah +6285373055427 dipakai untuk CS publik?).
- [ ] URL **Privacy Policy** (dan Syarat & Ketentuan bila ada).
- [ ] Konten **"Tentang Kami"**: cerita singkat, visi/misi, nilai.
- [ ] **Legalitas** (NIB/PT) bila ingin ditampilkan — PRD §13 #4.

**Keputusan terbuka (PRD §13)**
- [ ] #4 Data legalitas ditampilkan? (ya/tidak + data)
- [ ] #5 **Domain final** (kandidat: `rakanponsel.co.id`?)
- [ ] Nama brand kanonik (RakanPay vs Rakan Digital vs Rakan Ponsel) — lihat §2.

---

## 4. Pemetaan ke `site_settings` (status pengisian)

| Field | Terisi? | Nilai / catatan |
|---|---|---|
| `play_store_url` | ✅ | tersedia |
| `whatsapp` | 🟡 | +6285373055427 — perlu konfirmasi sebagai nomor CS |
| `telegram` | ❌ | menunggu klien |
| `email` | ✅ | official@rakanponsel.co.id |
| `address` | 🟡 | hanya "Indonesia" — perlu alamat lengkap |
| `map_lat` / `map_lng` | ❌ | menunggu alamat |
| `about_content` | ❌ | menunggu klien |
| `social_proof` (jsonb) | 🟡 | angka PRD belum terverifikasi resmi |
