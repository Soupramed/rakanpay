import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle, Play, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CtaBand } from "@/components/site/CtaBand";
import { ProductCard } from "@/components/site/cards";
import { JsonLd } from "@/components/site/JsonLd";
import { iconMap } from "@/lib/icons";
import { getProduct, getProductSlugs, otherProducts } from "@/lib/queries/products";
import { site } from "@/lib/site";
import { storeUrl } from "@/lib/analytics";
import { breadcrumbJsonLd, pageOpenGraph, serviceJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/utils";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Produk tidak ditemukan" };
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/produk/${p.slug}` },
    // Produk belum punya opengraph-image.tsx sendiri → pakai gambar bawaan,
    // kalau tidak halaman ini tampil tanpa gambar saat dibagikan.
    openGraph: pageOpenGraph(`/produk/${p.slug}`, {
      type: "article",
      title: p.title,
      description: p.excerpt,
    }),
  };
}

export default async function ProdukDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const Icon = iconMap[p.icon];
  const related = await otherProducts(p.slug, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line pb-14 pt-28 md:pb-20 md:pt-32">
        <div
          aria-hidden
          className="rp-aurora pointer-events-none absolute right-[-10%] top-[-12%] -z-10 size-[40rem] rounded-full opacity-70"
          style={{ background: "radial-gradient(closest-side, rgba(27,99,255,0.14), transparent)" }}
        />
        <Container>
          <Breadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label: "Produk", href: "/produk" },
              { label: p.title },
            ]}
          />
          <div className="mt-7 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-caption font-semibold text-brand-strong ring-1 ring-inset ring-brand/15">
                {p.category}
              </span>
              <h1 className="mt-4 text-h1 text-balance text-ink">{p.title}</h1>
              <p className="mt-4 max-w-xl text-pretty text-body text-ink-muted">{p.tagline}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={storeUrl(site.playStoreUrl, "produk_detail")}
                  size="lg"
                  data-ga-event="click_download"
                  data-ga-location="produk_detail"
                  leftIcon={<Play className="size-[1.1rem] fill-current" strokeWidth={0} aria-hidden />}
                >
                  Unduh &amp; coba layanan
                </ButtonLink>
                <ButtonLink
                  href={waLink(site.whatsapp, `Halo RakanPay, saya ingin tahu soal layanan ${p.title}.`)}
                  size="lg"
                  variant="secondary"
                  data-ga-event="click_cs"
                  data-ga-location="produk_detail"
                  data-ga-channel="whatsapp"
                  leftIcon={<MessageCircle className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />}
                >
                  Tanya CS
                </ButtonLink>
              </div>
            </div>

            {/* Kartu spesifikasi layanan */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[1.5rem] border border-line bg-surface p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[var(--shadow-btn-brand)]">
                    <Icon className="size-7" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-h3 leading-tight text-ink">{p.title}</p>
                    <p className="text-body-sm text-ink-muted">{p.category}</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {p.highlights.map((h) => (
                    <div key={h.label} className="rounded-xl bg-surface-2 p-3.5">
                      <dt className="text-caption text-ink-muted">{h.label}</dt>
                      <dd className="tnum mt-1 text-body font-semibold text-ink">{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 inline-flex items-center gap-1.5 text-caption text-ink-muted">
                  <ShieldCheck className="size-4 text-verified" strokeWidth={1.75} aria-hidden />
                  Terverifikasi &amp; tercatat rapi di aplikasi
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* KEUNGGULAN */}
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-h2 text-ink">Kenapa memakai layanan ini</h2>
            <p className="mt-3 text-body text-ink-muted">
              Keunggulan yang langsung terasa di operasional konter Anda sehari-hari.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {p.features.map((f) => (
              <li
                key={f}
                className="flex gap-3 rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-xs)]"
              >
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                  <Check className="size-4" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-body-sm text-ink">{f}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CARA PAKAI (urutan nyata → penanda bernomor) */}
      <section className="bg-surface-2 py-16 md:py-20">
        <Container>
          <h2 className="text-h2 text-ink">Cara pakai</h2>
          <p className="mt-3 max-w-xl text-body text-ink-muted">
            Tiga langkah sederhana, dari input sampai struk siap dibagikan.
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {p.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-card border border-line bg-surface p-6">
                <span className="tnum block text-[2rem] font-semibold leading-none text-brand/25">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-h3 text-ink">{s.title}</h3>
                <p className="mt-1.5 text-body-sm text-ink-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* LAYANAN LAIN */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-h2 text-ink">Layanan lainnya</h2>
            <Link
              href="/produk"
              className="group inline-flex shrink-0 items-center gap-1 text-body-sm font-medium text-brand-strong underline-offset-4 transition-colors hover:underline"
            >
              Semua produk
              <ArrowRight
                className="size-4 transition-transform duration-[180ms] group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rp) => (
              <ProductCard key={rp.slug} p={rp} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Coba layanan ini langsung di aplikasi"
        subtitle="Unduh RakanPay, isi deposit, dan mulai melayani pelanggan hari ini juga."
        waText={`Halo RakanPay, saya tertarik dengan layanan ${p.title}.`}
      />

      <JsonLd
        data={[
          serviceJsonLd(p),
          breadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Produk", path: "/produk" },
            { name: p.title, path: `/produk/${p.slug}` },
          ]),
        ]}
      />
    </>
  );
}
