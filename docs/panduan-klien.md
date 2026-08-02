# Panduan untuk Klien — Setelah Website Ini Jadi Milik Anda Sepenuhnya

Dokumen ini untuk **Anda (klien/pemilik bisnis)**, bukan untuk developer. Tujuannya: supaya Anda paham apa saja yang sekarang jadi tanggung jawab Anda setelah kepemilikan Vercel, Supabase, dan domain dipindahkan dari developer ke Anda — tanpa perlu paham coding.

Untuk langkah teknis proses transfernya sendiri, itu ada di [handover.md](handover.md) (dokumen kerja developer). Dokumen ini adalah **hasil akhirnya**: apa yang perlu Anda tahu untuk menjaga website ini tetap jalan sendiri.

---

## 1. Tiga hal yang sekarang jadi milik Anda

| Akun | Fungsinya (bahasa sederhana) |
|---|---|
| **Vercel** | "Rumah" tempat website Anda tinggal — yang membuat website bisa diakses orang di internet. |
| **Supabase** | "Gudang data" — tempat semua produk, berita, promo, pesan kontak, dan gambar tersimpan. |
| **Domain** (mis. `rakanponsel.co.id`) | Alamat website Anda — yang diketik orang di browser untuk sampai ke situs Anda. |

Ketiganya sekarang terdaftar pakai **email Anda sendiri**, bukan email developer. Simpan baik-baik password & aktifkan 2FA (verifikasi 2 langkah) di ketiganya — ini jadi "kunci rumah" website Anda.

---

## 2. Domain kustom & HTTPS — ini urusan Anda

- **Perpanjangan tahunan**: domain harus diperpanjang tiap tahun ke tempat Anda mendaftarkannya (registrar). **Kalau lupa perpanjang, website Anda langsung tidak bisa diakses** — ini penyebab paling umum website "tiba-tiba hilang". Aktifkan **auto-renew** di registrar kalau tersedia, dan pastikan kartu pembayaran di sana selalu valid.
- **HTTPS (gembok hijau/aman di browser)**: ini **otomatis** diurus Vercel, Anda tidak perlu beli atau perpanjang sertifikat apa pun secara terpisah.
- **Pengaturan DNS**: sudah dikonfigurasi saat setup awal. Anda **tidak perlu mengubah apa pun** di sini kecuali developer/technical support yang mengarahkan — salah ubah DNS bisa membuat situs atau email perusahaan Anda down.

---

## 3. Google Analytics — ini juga urusan Anda

Property Google Analytics sudah dibuat pakai akun Google Anda. Ini alat untuk melihat performa website — berapa pengunjung, dan yang lebih penting, 3 hal ini:

- **Klik download aplikasi** — berapa orang yang klik tombol download dari website.
- **Klik hubungi CS** — berapa orang yang klik WhatsApp/Telegram dari website (biasanya sinyal minat paling kuat).
- **Kontak form terkirim** — berapa orang yang isi form Kontak.

**Cara baca:** buka [analytics.google.com](https://analytics.google.com) → login → Reports → Engagement → Events. Cek berkala (mingguan/bulanan) untuk tahu apakah website ini benar-benar mendatangkan calon agen/pelanggan.

**Kalau nanti ganti staf IT/developer:** cukup invite mereka lewat Admin → Account Access Management sebagai "Editor" — **jangan pernah berikan password akun Google utama Anda** ke siapa pun.

---

## 4. Vercel & Supabase — jarang perlu disentuh, tapi perlu dipantau

- **Konten (produk/berita/promo)**: dikelola sendiri lewat halaman `/admin` — begitu klik Publish, otomatis tayang dalam hitungan menit. Tidak perlu "deploy ulang" manual untuk ini.
- **Kalau website error/down**: cek Vercel Dashboard → tab **Deployments**, lihat apakah ada tanda merah/gagal build. Kalau ada dan Anda tidak paham error-nya, screenshot dan kirim ke technical support.
- **Biaya**: Vercel & Supabase punya paket gratis dengan batas pemakaian (jumlah pengunjung, ukuran database/storage). Cek halaman **Billing/Usage** di kedua dashboard sesekali — kalau bisnis berkembang dan trafik naik banyak, mungkin perlu upgrade ke paket berbayar supaya situs tidak dibatasi.
- **Service Role Key (Supabase)**: ini seperti "kunci master" ke seluruh data Anda. **Jangan pernah membagikan ini ke siapa pun** kecuali developer terpercaya yang sedang membantu Anda, dan itu pun sebaiknya lewat cara aman (bukan WhatsApp/email biasa).

---

## 5. Yang BOLEH Anda lakukan sendiri (tanpa hubungi developer)

- Tambah/edit/hapus Produk, Berita, Promo lewat `/admin`.
- Ubah info di halaman Pengaturan (kontak, link toko, dll).
- Balas/pantau pesan masuk di inbox Kontak.
- Baca statistik di Google Analytics.
- Perpanjang domain di registrar.
- Reset password login admin (lewat menu lupa password) atau login Vercel/Supabase Anda sendiri.

## 6. Yang sebaiknya hubungi developer/technical support dulu

- Ada permintaan fitur baru atau perubahan tampilan/kode.
- Muncul error teknis di admin panel yang tidak Anda mengerti.
- Perlu mengubah *environment variables* teknis (API key, dll) — kecuali sudah dipandu langkah demi langkah.
- Masalah DNS/domain yang rumit (situs down padahal domain belum expired).

---

## 7. Checklist berkala (supaya situs tidak tiba-tiba bermasalah)

- [ ] Domain diperpanjang sebelum tanggal kedaluwarsa (idealnya auto-renew aktif).
- [ ] Cek tagihan/usage Vercel & Supabase setiap beberapa bulan — jangan sampai kena limit atau nunggak.
- [ ] Buka Google Analytics minimal sebulan sekali untuk pantau performa.
- [ ] Sesekali cek 2FA & password akun Vercel/Supabase/Google/registrar domain masih aman.

---

## 8. Kalau butuh bantuan teknis

Simpan kontak developer/technical support untuk kasus di luar daftar "boleh dilakukan sendiri" di atas. Anda bisa memberi akses sementara (invite sebagai Editor/Member) ke Vercel/Supabase/GA saat butuh bantuan, lalu cabut akses itu setelah selesai — jadi Anda tetap satu-satunya pemilik penuh.
