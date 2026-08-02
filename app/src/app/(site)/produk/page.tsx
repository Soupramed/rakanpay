import type { Metadata } from "next";
import Link from "next/link";
import { BadgePercent } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductExplorer } from "@/components/site/ProductExplorer";
import { CtaBand } from "@/components/site/CtaBand";
import { productCategories } from "@/lib/content";
import { getProducts } from "@/lib/queries/products";
import { pageOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Produk & Layanan",
  description:
    "Pulsa & paket data, token PLN, BPJS, QRIS toko, e-Money & e-Toll, sampai deposit instan — semua layanan agen RakanPay dalam satu aplikasi.",
  alternates: { canonical: "/produk" },
  openGraph: pageOpenGraph("/produk"),
};

export default async function ProdukPage() {
  const products = await getProducts();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Produk" }]}
        title="Semua layanan dalam satu aplikasi"
        description="Setiap layanan di bawah ini menghasilkan margin untuk konter Anda — dari transaksi harian sampai tagihan bulanan pelanggan. Pilih kategori untuk menjelajah."
      />
      <section className="py-14 md:py-20">
        <Container>
          {/* Judul section wajib ada agar kartu (h3) tidak melompati level dari
              h1 PageHeader (WCAG 1.3.1). Visualnya sudah dijelaskan PageHeader,
              jadi cukup untuk pembaca layar. */}
          <h2 className="sr-only">Daftar layanan</h2>
          <ProductExplorer products={products} categories={productCategories} />
        </Container>
      </section>
      <section className="pb-14 md:pb-20">
        <Container>
          <div className="relative flex flex-col overflow-hidden rounded-card shadow-[var(--shadow-pop)] md:flex-row">
            <div className="relative flex flex-1 flex-col items-start justify-center gap-4 bg-brand p-8 text-white md:p-12">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-caption font-bold tracking-wide backdrop-blur-sm">
                PROMO SPESIAL
              </span>
              <h2 className="text-h2 text-white">Cashback 10% Pulsa &amp; Paket Data</h2>
              <p className="max-w-md text-pretty text-body text-white">
                Dapatkan cashback hingga Rp 50.000 untuk setiap transaksi pulsa dan paket
                data memakai saldo RakanPay. Berlaku selama periode promo berjalan.
              </p>
              <Link
                href="/promo"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-btn bg-white px-5 text-[1rem] font-medium text-brand transition-[transform,background-color] duration-[180ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0"
              >
                Klaim sekarang
              </Link>
            </div>
            <div className="relative flex min-h-[10rem] flex-none items-center justify-center overflow-hidden bg-gradient-to-br from-brand-strong to-navy p-8 md:min-h-0 md:w-[34%]">
              <div
                aria-hidden
                className="absolute -right-10 -top-12 size-44 rounded-full bg-white/10"
              />
              <div
                aria-hidden
                className="absolute -bottom-12 -left-6 size-36 rounded-full bg-white/10"
              />
              <BadgePercent
                aria-hidden
                className="absolute right-4 top-4 size-8 text-white/20"
                strokeWidth={1.5}
              />
              <span className="relative text-5xl font-extrabold italic text-white">-10%</span>
            </div>
          </div>
        </Container>
      </section>
      <CtaBand
        title="Satu aplikasi, semua layanan"
        subtitle="Unduh RakanPay dan mulai melayani setiap kebutuhan pelanggan dari satu tempat."
        waText="Halo RakanPay, saya ingin tahu lebih lanjut soal layanan agen."
      />
    </>
  );
}
