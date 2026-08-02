/**
 * Konfigurasi & konten ringkas situs RakanPay.
 * Katalog Produk/Berita/Promo ada di lib/content.ts (sumber tunggal).
 * Sumber nilai resmi: docs/brand-assets.md.  Icon = key → dipetakan di lib/icons.tsx.
 */

export type IconKey =
  | "pulsa" | "data" | "pln" | "bpjs" | "pdam" | "qris" | "emoney" | "etoll"
  | "deposit" | "transfer" | "shield" | "bolt" | "clock" | "wallet" | "headset";

export const site = {
  name: "RakanPay",
  legalName: "RAKAN PONSEL DIGITAL",
  tagline: "Bisnis pulsa yang berjalan mulus.",
  descriptionShort:
    "Aplikasi agen untuk pulsa, paket data, token PLN, BPJS, QRIS toko, sampai e-Toll — satu aplikasi, harga hemat, transaksi instan.",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.otoreport.rakandigital",
  whatsapp: "6285373055427",
  whatsappDisplay: "+62 853-7305-5427",
  telegram: "", // menunggu klien (brand-assets §3)
  email: "official@rakanponsel.co.id",
  address: "Jl. Muhammadiyah No.59, Batoh, Lueng Bata, Kota Banda Aceh",
} as const;

/** Tautan sosial resmi — ditampilkan di footer. */
export const socials = {
  instagram: "https://instagram.com/rakanponsel",
  facebook: "https://facebook.com/rakanponsel",
  tiktok: "https://tiktok.com/@rakanponsel",
  youtube: "https://youtube.com/@rakanponsel",
} as const;

/** Angka bukti sosial — sumber PRD §1, MENUNGGU verifikasi resmi klien. */
export const socialProof = {
  rating: 4.6,
  reviews: 128,
  downloads: "5.000+",
  unverified: true,
};

export const navLinks = [
  { label: "Produk", href: "/produk" },
  { label: "Berita", href: "/berita" },
  { label: "Promo", href: "/promo" },
  { label: "Tentang", href: "/tentang-kami" },
];

/** Alasan memilih (bukan 4 kartu identik — dipakai editorial berselang). */
export const reasons: { icon: IconKey; title: string; desc: string }[] = [
  { icon: "wallet", title: "Harga hemat, margin lebih", desc: "Harga agen yang benar-benar bersaing supaya tiap transaksi menyisakan untung." },
  { icon: "bolt", title: "Transaksi instan", desc: "Pulsa, token, dan tagihan diproses dalam hitungan detik — pelanggan tidak menunggu." },
  { icon: "shield", title: "Deposit aman", desc: "Saldo tercatat rapi, riwayat transparan, dan setiap transaksi bisa dilacak." },
  { icon: "headset", title: "CS siap 24 jam", desc: "Tim dukungan lewat WhatsApp & Telegram, sepanjang hari tiap hari." },
];

/** Data contoh untuk signature "Live Transaction Stream". Ilustrasi. */
export const sampleTransactions: {
  icon: IconKey;
  name: string;
  detail: string;
  amount: number;
  seconds: number;
}[] = [
  { icon: "pulsa", name: "Pulsa Telkomsel", detail: "0812••••4471", amount: 50000, seconds: 0.8 },
  { icon: "pln", name: "Token PLN", detail: "32••••••8890", amount: 100000, seconds: 1.1 },
  { icon: "bpjs", name: "BPJS Kesehatan", detail: "0001••••2231", amount: 150000, seconds: 0.6 },
  { icon: "etoll", name: "Top-up e-Toll Mandiri", detail: "e-Money", amount: 200000, seconds: 0.9 },
  { icon: "data", name: "Paket Data XL 10GB", detail: "0817••••2093", amount: 55000, seconds: 0.7 },
  { icon: "qris", name: "QRIS — Warung Bu Sri", detail: "Pembayaran", amount: 24000, seconds: 0.5 },
  { icon: "pulsa", name: "Pulsa Indosat", detail: "0856••••1180", amount: 25000, seconds: 0.8 },
  { icon: "pln", name: "Token PLN", detail: "14••••••5527", amount: 50000, seconds: 1.0 },
  { icon: "data", name: "Paket Data Telkomsel 5GB", detail: "0813••••7742", amount: 40000, seconds: 0.7 },
  { icon: "bpjs", name: "BPJS Ketenagakerjaan", detail: "1902••••7745", amount: 108000, seconds: 0.9 },
];

export type Reason = (typeof reasons)[number];
