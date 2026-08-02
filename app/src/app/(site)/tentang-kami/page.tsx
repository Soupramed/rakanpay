import type { Metadata } from "next";
import { HeartHandshake, ReceiptText, ShieldCheck, UserRound, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { site } from "@/lib/site";
import { getSettings } from "@/lib/queries/settings";
import { pageOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `${site.legalName} adalah perusahaan di balik RakanPay — aplikasi agen pulsa & PPOB untuk pemilik konter dan reseller di seluruh Indonesia.`,
  alternates: { canonical: "/tentang-kami" },
  openGraph: pageOpenGraph("/tentang-kami"),
};

const values = [
  {
    icon: ShieldCheck,
    title: "Amanah",
    desc: "Deposit agen adalah uang nyata. Kami menjaganya dengan catatan yang rapi dan bisa dilacak.",
  },
  {
    icon: Zap,
    title: "Cepat",
    desc: "Transaksi diproses dalam hitungan detik supaya pelanggan tidak pernah menunggu lama.",
  },
  {
    icon: HeartHandshake,
    title: "Membumi",
    desc: "Dibuat untuk pemilik konter dan reseller rumahan — bahasa yang jelas, tanpa ribet.",
  },
  {
    icon: ReceiptText,
    title: "Transparan",
    desc: "Setiap rupiah masuk dan keluar tercatat, dengan riwayat yang mudah dicocokkan.",
  },
];

const facts = [
  { label: "Produk", value: "RakanPay" },
  { label: "Kategori layanan", value: "6 layanan" },
  { label: "Ketersediaan", value: "Android · 24 jam" },
  { label: "Dukungan", value: "WhatsApp & Telegram" },
];

export default async function TentangPage() {
  const { socialProof, aboutContent } = await getSettings();
  const stats = [
    { value: socialProof.rating.toString().replace(".", ","), label: "Rating Google Play", suffix: "★" },
    { value: socialProof.downloads, label: "Unduhan aplikasi" },
    { value: "6", label: "Kategori layanan" },
    { value: "24 jam", label: "Dukungan CS" },
  ];
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]}
        title="Perusahaan di balik RakanPay"
        description={`${site.legalName} membangun RakanPay agar siapa pun bisa menjalankan bisnis pulsa dan PPOB dengan modal ringan dan layanan yang lengkap.`}
      />

      {/* Cerita */}
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2 text-ink">Bisnis pulsa yang berjalan mulus, untuk semua orang</h2>
            <div className="mt-5 flex flex-col gap-4 text-body text-ink-muted">
              {aboutContent ? <p className="text-pretty text-ink">{aboutContent}</p> : null}
              <p className="text-pretty">
                RakanPay lahir dari kebutuhan sederhana: pemilik konter dan reseller butuh satu
                aplikasi yang bisa diandalkan untuk melayani pulsa, tagihan, dan pembayaran digital —
                tanpa berpindah-pindah platform, tanpa modal besar.
              </p>
              <p className="text-pretty">
                Di pasar PPOB Indonesia yang padat, kepercayaan adalah segalanya. Agen menaruh deposit
                uang sungguhan, jadi mereka pantas mendapat layanan yang cepat, harga yang jujur, dan
                dukungan yang benar-benar bisa dihubungi. Itulah yang kami kejar setiap hari.
              </p>
              <p className="text-pretty">
                Aplikasi ini terus dikembangkan dengan satu ukuran keberhasilan: semakin banyak
                transaksi kecil yang berhasil, terus-menerus, di konter-konter di seluruh Indonesia.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-h3 text-ink">Sekilas</h3>
              <dl className="mt-5 divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-center justify-between gap-3 py-3">
                    <dt className="text-body-sm text-ink-muted">{f.label}</dt>
                    <dd className="text-body-sm font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Visi & Misi */}
      <section className="bg-surface-2 py-16 md:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-line bg-surface p-7 shadow-[var(--shadow-xs)]">
            <h2 className="text-h3 text-brand">Visi</h2>
            <p className="mt-3 text-pretty text-body text-ink">
              Menjadi mitra transaksi digital yang paling dipercaya bagi konter dan reseller di
              seluruh Indonesia.
            </p>
          </div>
          <div className="rounded-card border border-line bg-surface p-7 shadow-[var(--shadow-xs)]">
            <h2 className="text-h3 text-brand">Misi</h2>
            <ul className="mt-3 flex flex-col gap-2.5 text-body text-ink-muted">
              <li className="text-pretty">Menyediakan layanan PPOB lengkap dengan harga yang hemat dan jujur.</li>
              <li className="text-pretty">Menjaga setiap transaksi tetap cepat, aman, dan tercatat.</li>
              <li className="text-pretty">Memberi dukungan yang responsif, sepanjang hari, dalam bahasa yang jelas.</li>
            </ul>
          </div>
        </Container>
      </section>

      {/* Nilai */}
      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-h2 text-ink">Nilai yang kami pegang</h2>
          <p className="mt-3 max-w-xl text-body text-ink-muted">
            Empat prinsip yang memandu cara kami membangun produk dan melayani agen.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-card border border-line bg-surface p-7 text-center shadow-[var(--shadow-xs)] transition-[transform,box-shadow] duration-[260ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-50 text-brand">
                    <Icon className="size-[1.35rem]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-h3 text-ink">{v.title}</h3>
                  <p className="mt-1.5 text-body-sm text-ink-muted">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Tim — placeholder: belum ada data tim resmi untuk ditampilkan */}
      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-h2 text-ink">Tim di balik RakanPay</h2>
          <p className="mt-3 max-w-xl text-body text-ink-muted">
            Profil lengkap tim akan kami tambahkan di sini setelah datanya siap.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-card border border-line bg-surface shadow-[var(--shadow-xs)] transition-[transform,box-shadow] duration-[260ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="grid aspect-square place-items-center bg-surface-2">
                  <UserRound className="size-10 text-ink-muted/50" strokeWidth={1.5} aria-hidden />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-body-sm font-semibold text-ink">Anggota tim {i + 1}</h3>
                  <span className="mt-1.5 inline-block rounded-full bg-surface-2 px-2.5 py-0.5 text-caption font-medium text-ink-muted">
                    Profil segera hadir
                  </span>
                  <p className="mt-2.5 text-caption text-ink-muted">
                    Nama, jabatan, dan foto akan ditambahkan setelah data resmi tersedia.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Angka (band navy) */}
      <section className="pb-16 md:pb-20">
        <Container>
          <div className="rounded-[1.75rem] bg-navy px-6 py-12 md:px-12 md:py-14">
            <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="tnum text-h1 font-semibold text-white">
                      {s.value}
                      {s.suffix && <span className="text-brand-100">{s.suffix}</span>}
                    </span>
                    <span className="mt-1 block text-body-sm text-ink-on-navy">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            {socialProof.unverified && (
              <p className="mt-8 border-t border-navy-line pt-5 text-caption text-ink-on-navy">
                Rating &amp; unduhan bersumber dari Google Play dan sedang dalam proses verifikasi
                resmi. Angka final akan diperbarui bersama data dari klien.
              </p>
            )}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Mari tumbuh bersama RakanPay"
        subtitle="Unduh aplikasinya, atau hubungi kami untuk berbincang soal kerja sama dan kemitraan."
        waText="Halo RakanPay, saya ingin tahu lebih lanjut tentang perusahaan dan kemitraan."
      />
    </>
  );
}
