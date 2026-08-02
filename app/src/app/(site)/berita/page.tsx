import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { FeaturedNewsCard } from "@/components/site/cards";
import { NewsExplorer } from "@/components/site/NewsExplorer";
import { CtaBand } from "@/components/site/CtaBand";
import { newsCategories } from "@/lib/content";
import { getPublishedNews } from "@/lib/queries/news";
import { pageOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Berita & Pengumuman",
  description:
    "Kabar produk terbaru, pengumuman layanan, dan tips praktis untuk agen RakanPay. Ikuti perkembangan dari satu tempat.",
  alternates: { canonical: "/berita" },
  openGraph: pageOpenGraph("/berita"),
};

export default async function BeritaPage() {
  const [featured, ...rest] = await getPublishedNews();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Berita" }]}
        title="Berita & pengumuman"
        description="Kabar produk, pengumuman layanan, dan tips agar konter Anda terus tumbuh."
      />
      <section className="py-14 md:py-20">
        <Container>
          {featured ? <FeaturedNewsCard n={featured} /> : null}
          <div className="mt-14">
            <h2 className="text-h2 text-ink">Semua berita</h2>
            <p className="mt-2 text-body text-ink-muted">
              Telusuri berdasarkan kategori atau cari topik tertentu.
            </p>
            <div className="mt-8">
              <NewsExplorer items={rest} categories={newsCategories} />
            </div>
          </div>
        </Container>
      </section>
      <CtaBand
        title="Jangan sampai ketinggalan kabar"
        subtitle="Unduh aplikasi RakanPay untuk pemberitahuan produk, promo, dan pengumuman langsung di ponsel Anda."
        waText="Halo RakanPay, saya ingin berlangganan info produk dan promo."
      />
    </>
  );
}
