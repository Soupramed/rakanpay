import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { RichContent } from "@/components/site/RichContent";
import { ShareButtons } from "@/components/site/share";
import { NewsThumb, NewsCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { getNews, getNewsSlugs, relatedNews } from "@/lib/queries/news";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { formatTanggal } from "@/lib/utils";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getNewsSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = await getNews(slug);
  if (!n) return { title: "Berita tidak ditemukan" };
  return {
    title: n.title,
    description: n.excerpt,
    alternates: { canonical: `/berita/${n.slug}` },
    openGraph: {
      type: "article",
      title: n.title,
      description: n.excerpt,
      url: `/berita/${n.slug}`,
      publishedTime: n.date,
      authors: [n.author],
    },
  };
}

export default async function BeritaDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = await getNews(slug);
  if (!n) notFound();

  const related = await relatedNews(n.slug, 3);

  return (
    <>
      <article className="pb-16 pt-28 md:pt-32">
        <Container>
          <div className="mx-auto max-w-[46rem]">
            <Breadcrumbs
              items={[
                { label: "Beranda", href: "/" },
                { label: "Berita", href: "/berita" },
                { label: n.title },
              ]}
            />

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm text-ink-muted">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-caption font-semibold text-brand-strong ring-1 ring-inset ring-brand/15">
                {n.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" strokeWidth={1.75} aria-hidden />
                <time className="tnum" dateTime={n.date}>
                  {formatTanggal(n.date)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" strokeWidth={1.75} aria-hidden />
                {n.readMinutes} menit baca
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4" strokeWidth={1.75} aria-hidden />
                {n.author}
              </span>
            </div>

            <h1 className="mt-4 text-h1 text-balance text-ink">{n.title}</h1>
            <p className="mt-4 text-pretty text-body text-ink-muted">{n.excerpt}</p>

            <NewsThumb n={n} priority className="mt-8 aspect-[2/1] rounded-2xl border border-line" />

            <div className="mt-10">
              <RichContent blocks={n.content} />
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <ShareButtons title={n.title} />
            </div>
          </div>
        </Container>
      </article>

      {/* BERITA TERKAIT */}
      <section className="border-t border-line bg-surface-2 py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-h2 text-ink">Berita terkait</h2>
            <Link
              href="/berita"
              className="inline-flex shrink-0 items-center gap-1.5 text-body-sm font-medium text-brand-strong underline-offset-4 transition-colors hover:underline"
            >
              <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
              Semua berita
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <NewsCard key={r.slug} n={r} />
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-16 md:pt-20">
        <CtaBand
          title="Pelanggan menunggu layanan yang lengkap"
          subtitle="Unduh RakanPay dan mulai melayani pulsa, tagihan, QRIS, sampai e-Toll dari satu aplikasi."
          waText="Halo RakanPay, saya ingin tahu cara menjadi agen."
        />
      </div>

      <JsonLd
        data={[
          articleJsonLd(n),
          breadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Berita", path: "/berita" },
            { name: n.title, path: `/berita/${n.slug}` },
          ]),
        ]}
      />
    </>
  );
}
