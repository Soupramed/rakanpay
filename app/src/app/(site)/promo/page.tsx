import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { PromoExplorer } from "@/components/site/PromoExplorer";
import { CtaBand } from "@/components/site/CtaBand";
import { getVisiblePromos } from "@/lib/queries/promos";
import { pageOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Promo & Penawaran",
  description:
    "Cashback token PLN, bonus deposit, gratis biaya QRIS, dan penawaran lain untuk agen RakanPay. Lihat promo yang sedang berjalan.",
  alternates: { canonical: "/promo" },
  openGraph: pageOpenGraph("/promo"),
};

export default async function PromoPage() {
  const promos = await getVisiblePromos();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Promo" }]}
        title="Promo untuk agen RakanPay"
        description="Penawaran yang menambah margin dan mempermudah Anda memulai. Promo yang sudah berakhir tetap bisa dilihat sebagai arsip."
      />
      <section className="py-14 md:py-20">
        <Container>
          {/* Lihat catatan di /produk: section heading mencegah kartu (h3)
              melompat langsung dari h1 (WCAG 1.3.1). */}
          <h2 className="sr-only">Daftar promo</h2>
          <PromoExplorer promos={promos} />
        </Container>
      </section>
      <CtaBand
        title="Aktifkan promo langsung dari aplikasi"
        subtitle="Unduh RakanPay, isi deposit, dan manfaatkan penawaran yang sedang berjalan hari ini."
        waText="Halo RakanPay, saya ingin tahu promo yang sedang berjalan."
      />
    </>
  );
}
