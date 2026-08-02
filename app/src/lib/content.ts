/**
 * Katalog konten publik RakanPay — sumber tunggal untuk daftar & detail
 * (Produk, Berita, Promo). Fase 2: statis/dummy. Fase 3: pindah ke Supabase
 * (lihat docs/arsitektur.md §4). Slug & bentuk data disiapkan agar cocok
 * dengan skema DB nanti.
 */
import type { IconKey } from "./site";

/* ============================== PRODUK ============================== */

/** Kategori nyata untuk filter (UI menambah "Semua" sebagai default). */
export const productCategories = [
  "Pulsa & Data",
  "Tagihan",
  "Pembayaran",
  "Keuangan",
] as const;
export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  icon: IconKey;
  title: string;
  slug: string;
  category: ProductCategory;
  excerpt: string;
  tagline: string;
  features: string[];
  steps: { title: string; desc: string }[];
  highlights: { label: string; value: string }[];
  /** URL gambar terunggah (opsional); bila kosong, tampilan pakai ikon. */
  image?: string;
};

export const products: Product[] = [
  {
    icon: "pulsa",
    title: "Pulsa & Paket Data",
    slug: "pulsa-data",
    category: "Pulsa & Data",
    excerpt: "Semua operator, harga agen paling hemat, masuk seketika.",
    tagline:
      "Jualan pulsa dan paket data semua operator dengan harga agen yang benar-benar bersaing — transaksi masuk dalam hitungan detik.",
    features: [
      "Semua operator: Telkomsel, Indosat, XL, Axis, Tri, Smartfren.",
      "Harga agen bertingkat — makin ramai transaksi, makin hemat.",
      "Paket data harian sampai bulanan, termasuk kuota khusus.",
      "Nomor salah? Cek nomor otomatis sebelum transaksi diproses.",
    ],
    steps: [
      { title: "Pilih nominal", desc: "Ketik nomor pelanggan, sistem mengenali operator otomatis." },
      { title: "Konfirmasi", desc: "Periksa harga dan nominal, lalu tekan Bayar dari saldo." },
      { title: "Struk terkirim", desc: "Pulsa masuk seketika dan struk siap dibagikan ke pelanggan." },
    ],
    highlights: [
      { label: "Rata-rata proses", value: "< 3 detik" },
      { label: "Operator didukung", value: "6+" },
    ],
  },
  {
    icon: "pln",
    title: "Token & Tagihan PLN",
    slug: "pln",
    category: "Tagihan",
    excerpt: "Token listrik dan tagihan pascabayar, struk resmi otomatis.",
    tagline:
      "Layani token listrik prabayar dan tagihan PLN pascabayar dari satu menu, lengkap dengan struk resmi yang bisa langsung diserahkan.",
    features: [
      "Token prabayar semua daya, dari 20 token sampai jutaan.",
      "Cek dan bayar tagihan pascabayar sekaligus denda.",
      "Struk resmi berisi nomor token dan rincian tarif.",
      "Riwayat tersimpan rapi untuk pelanggan langganan.",
    ],
    steps: [
      { title: "Masukkan ID pelanggan", desc: "Nomor meter atau ID pelanggan diverifikasi ke server PLN." },
      { title: "Pilih nominal token", desc: "Nominal muncul lengkap dengan jumlah kWh perkiraan." },
      { title: "Token keluar", desc: "20 digit token tampil dan tersimpan di riwayat transaksi." },
    ],
    highlights: [
      { label: "Jenis layanan", value: "Prabayar & Pascabayar" },
      { label: "Struk", value: "Resmi PLN" },
    ],
  },
  {
    icon: "bpjs",
    title: "BPJS & Tagihan PPOB",
    slug: "ppob",
    category: "Tagihan",
    excerpt: "BPJS Kesehatan, PDAM, dan tagihan rutin lain dalam satu menu.",
    tagline:
      "Satu tempat untuk semua tagihan bulanan pelanggan — BPJS Kesehatan, PDAM, internet, sampai multifinance — tanpa berpindah aplikasi.",
    features: [
      "BPJS Kesehatan: cek tagihan seluruh anggota keluarga sekaligus.",
      "PDAM ratusan wilayah, tagihan air per bulan.",
      "Cicilan multifinance, internet, dan TV berlangganan.",
      "Tagihan tampil sebelum bayar — tidak ada kejutan biaya.",
    ],
    steps: [
      { title: "Pilih jenis tagihan", desc: "BPJS, PDAM, atau layanan lain dari daftar PPOB." },
      { title: "Masukkan nomor", desc: "Nomor pelanggan dicek dan tagihan berjalan ditampilkan." },
      { title: "Bayar & cetak", desc: "Bayar dari saldo, struk lunas langsung bisa dibagikan." },
    ],
    highlights: [
      { label: "Wilayah PDAM", value: "Ratusan" },
      { label: "Kategori tagihan", value: "10+" },
    ],
  },
  {
    icon: "qris",
    title: "QRIS Toko",
    slug: "qris",
    category: "Pembayaran",
    excerpt: "Terima pembayaran pelanggan lewat QRIS, dana masuk ke saldo.",
    tagline:
      "Ubah konter jadi merchant QRIS. Terima pembayaran dari semua bank dan e-wallet, dana masuk ke saldo dan siap dipakai transaksi berikutnya.",
    features: [
      "Satu QRIS menerima semua bank dan dompet digital.",
      "Dana masuk ke saldo agen — langsung berputar untuk jualan.",
      "Notifikasi pembayaran real-time, tidak perlu tanya pelanggan.",
      "Rekap harian rapi untuk pembukuan sederhana.",
    ],
    steps: [
      { title: "Aktifkan QRIS", desc: "Ajukan QRIS toko dari aplikasi, verifikasi sekali saja." },
      { title: "Tunjukkan kode", desc: "Pelanggan memindai QRIS dan membayar dari aplikasi apa pun." },
      { title: "Saldo bertambah", desc: "Dana masuk otomatis ke saldo dengan notifikasi seketika." },
    ],
    highlights: [
      { label: "Sumber bayar", value: "Semua bank & e-wallet" },
      { label: "Penyelesaian dana", value: "Ke saldo agen" },
    ],
  },
  {
    icon: "etoll",
    title: "E-Money & e-Toll",
    slug: "e-money",
    category: "Keuangan",
    excerpt: "Top-up e-Money dan saldo e-Toll semua bank, tanpa antre.",
    tagline:
      "Top-up saldo e-Money dan kartu tol semua bank langsung dari konter — layanan yang selalu dicari dan jarang ada di sekitar.",
    features: [
      "Saldo e-Toll Mandiri, BRI, BNI, dan BCA dalam satu menu.",
      "Top-up dompet digital populer untuk pelanggan.",
      "Nominal fleksibel mengikuti kebutuhan pelanggan.",
      "Proses instan — pelanggan bisa langsung lanjut perjalanan.",
    ],
    steps: [
      { title: "Pilih penerbit", desc: "Tentukan bank atau dompet digital tujuan top-up." },
      { title: "Masukkan nominal", desc: "Ketik nominal, konfirmasi harga, bayar dari saldo." },
      { title: "Saldo terisi", desc: "Pelanggan menempelkan kartu untuk memperbarui saldo." },
    ],
    highlights: [
      { label: "Penerbit e-Toll", value: "4 bank besar" },
      { label: "Proses", value: "Instan" },
    ],
  },
  {
    icon: "deposit",
    title: "Deposit Instan",
    slug: "deposit",
    category: "Keuangan",
    excerpt: "Isi saldo 24 jam lewat transfer & QRIS, langsung terpakai.",
    tagline:
      "Isi ulang saldo kapan saja lewat transfer bank atau QRIS. Saldo masuk otomatis dan langsung bisa dipakai bertransaksi — tanpa menunggu konfirmasi manual.",
    features: [
      "Deposit 24 jam lewat transfer bank atau QRIS.",
      "Saldo terverifikasi otomatis, tanpa konfirmasi manual.",
      "Riwayat deposit transparan dan mudah dicocokkan.",
      "Nominal bebas, mulai dari yang kecil untuk coba dulu.",
    ],
    steps: [
      { title: "Pilih metode", desc: "Transfer bank atau bayar QRIS langsung dari aplikasi." },
      { title: "Kirim sesuai kode", desc: "Ikuti nominal unik agar saldo terbaca otomatis." },
      { title: "Saldo aktif", desc: "Dalam hitungan menit saldo bertambah dan siap dipakai." },
    ],
    highlights: [
      { label: "Ketersediaan", value: "24 jam" },
      { label: "Verifikasi", value: "Otomatis" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function otherProducts(slug: string, n = 3) {
  return products.filter((p) => p.slug !== slug).slice(0, n);
}

/* ============================== BERITA ============================== */

export const newsCategories = ["Produk", "Pengumuman", "Tips Agen", "Perusahaan"] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string };

export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  cover: IconKey;
  date: string; // ISO YYYY-MM-DD
  author: string;
  readMinutes: number;
  content: NewsBlock[];
  /** URL thumbnail terunggah (opsional); bila kosong, tampilan pakai ikon. */
  image?: string;
};

export const news: NewsItem[] = [
  {
    slug: "dukungan-etoll-semua-bank",
    title: "RakanPay kini mendukung e-Toll semua bank",
    excerpt:
      "Top-up saldo e-Toll Mandiri, BCA, BRI, dan BNI langsung dari satu menu, tanpa pindah aplikasi.",
    category: "Produk",
    cover: "etoll",
    date: "2026-07-05",
    author: "Tim RakanPay",
    readMinutes: 3,
    content: [
      { type: "p", text: "Mulai hari ini, agen RakanPay bisa melayani **top-up saldo e-Toll dari empat bank besar** — Mandiri, BCA, BRI, dan BNI — langsung dari satu menu. Layanan ini menjawab permintaan yang paling sering muncul dari agen di jalur ramai kendaraan." },
      { type: "h2", text: "Kenapa ini penting untuk konter Anda" },
      { type: "p", text: "Saldo kartu tol adalah kebutuhan harian yang jarang tersedia di sekitar rumah pelanggan. Dengan menyediakannya, konter Anda punya alasan tambahan untuk didatangi — dan setiap kunjungan berpeluang jadi transaksi lain." },
      { type: "ul", items: [
        "Satu menu untuk semua penerbit kartu tol.",
        "Nominal fleksibel mengikuti kebutuhan pelanggan.",
        "Proses instan, pelanggan bisa langsung melanjutkan perjalanan.",
      ] },
      { type: "p", text: "Fitur sudah aktif otomatis untuk semua agen. Buka menu **E-Money & e-Toll** di aplikasi versi terbaru untuk mulai melayani." },
    ],
  },
  {
    slug: "pemeliharaan-server-pln",
    title: "Jadwal pemeliharaan layanan token PLN",
    excerpt:
      "Layanan token listrik akan dijeda singkat untuk pemeliharaan terjadwal. Simak jam dan antisipasinya.",
    category: "Pengumuman",
    cover: "pln",
    date: "2026-07-01",
    author: "Operasional RakanPay",
    readMinutes: 2,
    content: [
      { type: "p", text: "Untuk menjaga kualitas layanan, kami menjadwalkan **pemeliharaan singkat pada layanan token PLN**. Selama jendela ini, transaksi token listrik mungkin tertunda beberapa menit." },
      { type: "h2", text: "Waktu pemeliharaan" },
      { type: "p", text: "Pemeliharaan berlangsung dini hari saat transaksi paling sepi, untuk meminimalkan dampak ke konter Anda. Layanan lain seperti pulsa, data, dan QRIS tetap berjalan normal." },
      { type: "ul", items: [
        "Hanya layanan token PLN yang terpengaruh.",
        "Transaksi yang tertunda akan diproses ulang otomatis.",
        "Saldo tidak terpotong bila transaksi gagal.",
      ] },
      { type: "p", text: "Jika ada transaksi yang berstatus tertunda lebih dari 30 menit, hubungi CS kami dan tim akan segera membantu." },
    ],
  },
  {
    slug: "tips-omzet-konter-liburan",
    title: "5 cara menambah omzet konter di musim liburan",
    excerpt:
      "Musim liburan adalah puncak transaksi pulsa dan data. Ini strategi agar konter Anda tidak kehabisan pelanggan.",
    category: "Tips Agen",
    cover: "wallet",
    date: "2026-06-24",
    author: "Rina, Tim Edukasi Agen",
    readMinutes: 5,
    content: [
      { type: "p", text: "Musim liburan menggeser pola belanja pelanggan: kuota data melonjak, top-up e-Toll ramai, dan pembayaran digital naik. Berikut lima langkah praktis agar konter Anda memanfaatkannya." },
      { type: "h2", text: "1. Jaga saldo lebih tebal dari biasanya" },
      { type: "p", text: "Transaksi gagal karena saldo habis adalah omzet yang lari ke tetangga. Manfaatkan **deposit 24 jam** untuk mengisi saldo bahkan di tengah malam." },
      { type: "h2", text: "2. Tawarkan paket data besar" },
      { type: "p", text: "Perjalanan dan streaming menaikkan kebutuhan kuota. Sarankan paket bulanan yang lebih hemat untuk pelanggan yang bepergian." },
      { type: "ul", items: [
        "Sediakan top-up e-Toll untuk pemudik.",
        "Pasang QRIS agar pelanggan tanpa uang tunai tetap bisa bayar.",
        "Catat pelanggan langganan agar mudah menawarkan promo.",
      ] },
      { type: "quote", text: "Konter yang siap saldo dan lengkap layanannya selalu jadi tujuan pertama saat pelanggan butuh cepat.", cite: "Rina, Tim Edukasi Agen" },
      { type: "p", text: "Konsistensi kecil setiap hari — saldo cukup, layanan lengkap, respons cepat — yang membuat konter tumbuh sepanjang musim ramai." },
    ],
  },
  {
    slug: "qris-toko-untuk-agen",
    title: "QRIS Toko: cara mudah terima pembayaran non-tunai",
    excerpt:
      "Aktifkan QRIS di konter Anda dan terima pembayaran dari semua bank serta e-wallet, dana langsung masuk saldo.",
    category: "Produk",
    cover: "qris",
    date: "2026-06-18",
    author: "Tim RakanPay",
    readMinutes: 3,
    content: [
      { type: "p", text: "Semakin banyak pelanggan membayar tanpa uang tunai. Dengan **QRIS Toko**, konter Anda bisa menerima pembayaran dari aplikasi bank dan dompet digital mana pun — cukup satu kode." },
      { type: "h2", text: "Dana langsung berputar" },
      { type: "p", text: "Berbeda dari rekening biasa, pembayaran QRIS masuk ke **saldo agen** sehingga langsung bisa dipakai untuk transaksi berikutnya. Tidak perlu tarik-setor berulang." },
      { type: "ul", items: [
        "Aktivasi sekali, verifikasi cepat dari aplikasi.",
        "Notifikasi real-time setiap pembayaran masuk.",
        "Rekap harian membantu pembukuan sederhana.",
      ] },
      { type: "p", text: "Buka menu **QRIS Toko** untuk mengajukan kode merchant Anda hari ini." },
    ],
  },
  {
    slug: "keamanan-deposit-agen",
    title: "Bagaimana RakanPay menjaga saldo deposit agen",
    excerpt:
      "Deposit adalah uang nyata. Ini prinsip yang kami pegang agar saldo Anda tercatat rapi dan bisa dilacak.",
    category: "Perusahaan",
    cover: "shield",
    date: "2026-06-10",
    author: "Tim RakanPay",
    readMinutes: 4,
    content: [
      { type: "p", text: "Kami paham bahwa saldo deposit adalah **uang nyata milik agen**. Karena itu setiap rupiah yang masuk dan keluar tercatat dengan riwayat yang bisa Anda periksa kapan saja." },
      { type: "h2", text: "Transparan dan bisa dilacak" },
      { type: "ul", items: [
        "Setiap transaksi punya rincian waktu, nominal, dan status.",
        "Transaksi gagal tidak memotong saldo.",
        "Riwayat deposit mudah dicocokkan dengan mutasi bank.",
      ] },
      { type: "quote", text: "Kepercayaan dibangun dari catatan yang rapi, bukan janji. Itu prinsip yang kami pegang sejak awal." },
      { type: "p", text: "Bila ada selisih yang tidak Anda kenali, CS kami siap membantu menelusuri lewat riwayat transaksi." },
    ],
  },
  {
    slug: "cara-daftar-jadi-agen",
    title: "Panduan singkat mendaftar jadi agen RakanPay",
    excerpt:
      "Dari unduh aplikasi sampai transaksi pertama, hanya butuh beberapa menit. Ini langkah-langkahnya.",
    category: "Tips Agen",
    cover: "headset",
    date: "2026-06-02",
    author: "Tim RakanPay",
    readMinutes: 3,
    content: [
      { type: "p", text: "Menjadi agen RakanPay tidak butuh syarat rumit. Selama punya ponsel Android dan nomor aktif, Anda bisa mulai berjualan hari ini juga." },
      { type: "h2", text: "Langkahnya" },
      { type: "ul", items: [
        "Unduh aplikasi RakanPay dari Google Play.",
        "Daftar dengan nomor ponsel dan data diri singkat.",
        "Isi deposit awal lewat transfer atau QRIS.",
        "Mulai transaksi pertama — pulsa, token, atau tagihan.",
      ] },
      { type: "p", text: "Tanpa biaya pendaftaran. Bila butuh pendampingan, tim CS siap memandu lewat WhatsApp sepanjang hari." },
    ],
  },
  {
    slug: "harga-agen-bertingkat",
    title: "Memahami harga agen bertingkat di RakanPay",
    excerpt:
      "Makin ramai transaksi, makin hemat harga per item. Begini cara kerja tingkatan harga agar margin Anda maksimal.",
    category: "Tips Agen",
    cover: "wallet",
    date: "2026-05-22",
    author: "Rina, Tim Edukasi Agen",
    readMinutes: 4,
    content: [
      { type: "p", text: "Harga di RakanPay dirancang **bertingkat**: semakin aktif Anda bertransaksi, semakin baik harga yang didapat. Sistem ini menghargai agen yang konsisten." },
      { type: "h2", text: "Cara memaksimalkan margin" },
      { type: "ul", items: [
        "Fokus pada layanan dengan perputaran cepat seperti pulsa dan data.",
        "Tawarkan layanan bernilai lebih besar seperti token PLN dan e-Toll.",
        "Jaga konsistensi harian agar tingkatan harga naik.",
      ] },
      { type: "p", text: "Pantau posisi tingkatan Anda langsung dari aplikasi, dan sesuaikan strategi jualan tiap bulan." },
    ],
  },
  {
    slug: "pembaruan-aplikasi-juni",
    title: "Pembaruan aplikasi: antarmuka lebih ringan & cepat",
    excerpt:
      "Versi terbaru membawa tampilan yang lebih ringan, riwayat transaksi lebih jelas, dan proses yang lebih gesit.",
    category: "Produk",
    cover: "bolt",
    date: "2026-05-14",
    author: "Tim RakanPay",
    readMinutes: 2,
    content: [
      { type: "p", text: "Pembaruan terbaru berfokus pada **kecepatan dan kejelasan**. Menu ditata ulang agar layanan yang paling sering dipakai lebih mudah dijangkau." },
      { type: "ul", items: [
        "Halaman utama lebih ringan dan cepat dibuka.",
        "Riwayat transaksi menampilkan status lebih jelas.",
        "Pencarian layanan lebih gesit.",
      ] },
      { type: "p", text: "Perbarui aplikasi lewat Google Play untuk mendapatkan pengalaman terbaru." },
    ],
  },
  {
    slug: "cerita-agen-konter-berkembang",
    title: "Cerita agen: dari konter kecil ke langganan sekomplek",
    excerpt:
      "Bagaimana seorang agen memperluas layanan konternya dengan menambah PPOB dan QRIS. Sebuah studi singkat.",
    category: "Perusahaan",
    cover: "pulsa",
    date: "2026-05-06",
    author: "Tim RakanPay",
    readMinutes: 4,
    content: [
      { type: "p", text: "Berawal dari jualan pulsa saja, banyak agen menemukan bahwa **melengkapi layanan** adalah cara tercepat menambah pelanggan tetap. Kisah ini menggambarkan pola yang sering kami lihat." },
      { type: "h2", text: "Menambah layanan, menambah alasan datang" },
      { type: "p", text: "Ketika konter mulai menerima pembayaran tagihan dan QRIS, pelanggan datang bukan hanya untuk pulsa. Setiap kebutuhan baru adalah peluang transaksi tambahan." },
      { type: "quote", text: "Dulu pelanggan datang seminggu sekali beli pulsa. Sekarang mereka bayar listrik dan BPJS juga di sini." },
      { type: "p", text: "Kuncinya sederhana: sedia layanan yang dicari, jaga saldo, dan layani dengan ramah. Sisanya mengikuti." },
    ],
  },
];

export function getNews(slug: string) {
  return news.find((n) => n.slug === slug);
}
/** Terbaru dulu (data sudah diurut, tapi tetap eksplisit). */
export function latestNews(n = 3) {
  return [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
}
export function relatedNews(slug: string, n = 3) {
  const current = getNews(slug);
  if (!current) return news.slice(0, n);
  const sameCat = news.filter((x) => x.slug !== slug && x.category === current.category);
  const rest = news.filter((x) => x.slug !== slug && x.category !== current.category);
  return [...sameCat, ...rest].slice(0, n);
}

/* ============================== PROMO ============================== */

export type PromoStatus = "Aktif" | "Berakhir";

export type Promo = {
  slug: string;
  title: string;
  desc: string;
  tag: string;
  startsAt: string; // ISO
  endsAt: string; // ISO
  status: PromoStatus;
  code?: string;
  longDesc: string;
  mechanism: string[];
  terms: string[];
  /** URL banner terunggah (opsional); bila kosong, tampilan pakai gradien. */
  image?: string;
};

export const promos: Promo[] = [
  {
    slug: "cashback-token-pln",
    title: "Cashback 5% Token PLN",
    desc: "Setiap pembelian token listrik minimal Rp 50.000 sepanjang Juli.",
    tag: "Listrik",
    startsAt: "2026-07-01",
    endsAt: "2026-07-31",
    status: "Aktif",
    code: "PLNHEMAT",
    longDesc:
      "Setiap transaksi token PLN minimal Rp 50.000 mendapat cashback 5% yang langsung ditambahkan ke saldo agen. Berlaku untuk semua daya, tanpa batas jumlah transaksi selama periode promo.",
    mechanism: [
      "Masukkan kode PLNHEMAT saat konfirmasi pembelian token.",
      "Selesaikan pembayaran token minimal Rp 50.000 dari saldo.",
      "Cashback 5% masuk ke saldo dalam 1×24 jam.",
    ],
    terms: [
      "Berlaku 1–31 Juli 2026 untuk semua agen aktif.",
      "Minimal transaksi Rp 50.000 per pembelian token.",
      "Cashback maksimal Rp 25.000 per transaksi.",
      "Tidak dapat digabung dengan promo token lain.",
    ],
  },
  {
    slug: "bonus-deposit-pertama",
    title: "Bonus saldo Rp 25.000 deposit pertama",
    desc: "Agen baru dapat bonus saldo untuk mulai berjualan hari ini juga.",
    tag: "Deposit",
    startsAt: "2026-07-01",
    endsAt: "2026-07-31",
    status: "Aktif",
    code: "MULAI25",
    longDesc:
      "Khusus agen baru: lakukan deposit pertama minimal Rp 100.000 dan dapatkan tambahan saldo Rp 25.000 untuk modal transaksi pertama Anda. Cara paling hemat untuk memulai.",
    mechanism: [
      "Daftar dan verifikasi akun agen baru.",
      "Lakukan deposit pertama minimal Rp 100.000.",
      "Bonus Rp 25.000 otomatis ditambahkan ke saldo.",
    ],
    terms: [
      "Hanya untuk akun agen yang baru pertama kali deposit.",
      "Minimal deposit pertama Rp 100.000.",
      "Bonus tidak dapat ditarik tunai, hanya untuk transaksi.",
      "Satu bonus per agen.",
    ],
  },
  {
    slug: "gratis-biaya-qris",
    title: "Gratis biaya layanan QRIS bulan pertama",
    desc: "Aktifkan QRIS Toko dan nikmati bebas biaya layanan di bulan pertama.",
    tag: "QRIS",
    startsAt: "2026-07-01",
    endsAt: "2026-08-15",
    status: "Aktif",
    longDesc:
      "Aktifkan QRIS Toko selama periode promo dan seluruh biaya layanan pembayaran QRIS masuk gratis untuk bulan pertama. Kesempatan mencoba pembayaran non-tunai tanpa memikirkan biaya.",
    mechanism: [
      "Ajukan aktivasi QRIS Toko dari aplikasi.",
      "Selesaikan verifikasi merchant.",
      "Bulan pertama otomatis bebas biaya layanan.",
    ],
    terms: [
      "Berlaku untuk aktivasi QRIS baru selama periode promo.",
      "Bebas biaya berlaku 30 hari sejak QRIS aktif.",
      "Setelah bulan pertama, biaya layanan normal berlaku.",
    ],
  },
  {
    slug: "hadiah-transaksi-teraktif",
    title: "Hadiah bulanan untuk agen teraktif",
    desc: "Kumpulkan transaksi terbanyak bulan ini dan menangkan bonus saldo.",
    tag: "Apresiasi",
    startsAt: "2026-07-01",
    endsAt: "2026-07-31",
    status: "Aktif",
    longDesc:
      "Sebagai apresiasi untuk agen yang konsisten, RakanPay memberi bonus saldo bulanan bagi agen dengan jumlah transaksi terbanyak. Makin aktif Anda melayani pelanggan, makin besar peluang menang.",
    mechanism: [
      "Bertransaksi seperti biasa sepanjang bulan.",
      "Jumlah transaksi dihitung otomatis oleh sistem.",
      "Pemenang diumumkan dan bonus dikirim awal bulan berikutnya.",
    ],
    terms: [
      "Perhitungan berdasarkan jumlah transaksi berhasil.",
      "Transaksi yang dibatalkan tidak dihitung.",
      "Keputusan panitia bersifat final.",
    ],
  },
  {
    slug: "diskon-admin-transfer",
    title: "Diskon admin transfer antar bank",
    desc: "Potongan biaya admin untuk transfer ke semua bank nasional.",
    tag: "Transfer",
    startsAt: "2026-06-01",
    endsAt: "2026-06-20",
    status: "Berakhir",
    longDesc:
      "Selama periode promo, biaya admin transfer antar bank mendapat potongan untuk semua bank nasional. Promo ini telah berakhir — pantau halaman ini untuk penawaran berikutnya.",
    mechanism: [
      "Pilih layanan transfer antar bank.",
      "Diskon admin diterapkan otomatis saat periode berlaku.",
    ],
    terms: [
      "Berlaku 1–20 Juni 2026.",
      "Potongan admin sesuai ketentuan tiap bank tujuan.",
    ],
  },
  {
    slug: "bonus-data-akhir-pekan",
    title: "Bonus margin paket data akhir pekan",
    desc: "Margin ekstra untuk penjualan paket data setiap akhir pekan Mei.",
    tag: "Data",
    startsAt: "2026-05-01",
    endsAt: "2026-05-31",
    status: "Berakhir",
    longDesc:
      "Setiap akhir pekan sepanjang Mei, penjualan paket data mendapat margin ekstra. Promo ini telah berakhir — nantikan program serupa di bulan mendatang.",
    mechanism: [
      "Jual paket data pada Sabtu–Minggu selama Mei.",
      "Margin ekstra dihitung otomatis di setiap transaksi.",
    ],
    terms: [
      "Berlaku setiap Sabtu–Minggu sepanjang Mei 2026.",
      "Hanya untuk transaksi paket data.",
    ],
  },
];

export function getPromo(slug: string) {
  return promos.find((p) => p.slug === slug);
}
export function activePromos() {
  return promos.filter((p) => p.status === "Aktif");
}
export function otherPromos(slug: string, n = 3) {
  const active = promos.filter((p) => p.slug !== slug && p.status === "Aktif");
  const ended = promos.filter((p) => p.slug !== slug && p.status !== "Aktif");
  return [...active, ...ended].slice(0, n);
}
