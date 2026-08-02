import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";
import { formatTanggal } from "@/lib/utils";
import { latestNews } from "@/lib/queries/news";
import type { NewsItem } from "@/lib/content";

/** Foto generik untuk berita tanpa gambar terunggah sendiri (lihat lib/queries/news.ts). */
const fallbackPhotos = ["/images/home/news-1.webp", "/images/home/news-2.webp", "/images/home/news-3.webp"];

function HomeThumb({ n, index, className }: { n: NewsItem; index: number; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className ?? ""}`}>
      <Image
        src={n.image ?? fallbackPhotos[index % fallbackPhotos.length]}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
        className="object-cover"
      />
    </div>
  );
}

function FeaturedItem({ n, index }: { n: NewsItem; index: number }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-[transform,box-shadow] duration-[260ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:shadow-card-hover">
        <HomeThumb n={n} index={index} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col p-5">
          <time className="tnum text-caption text-ink-muted" dateTime={n.date}>
            {formatTanggal(n.date)}
          </time>
          <h3 className="mt-2 text-h3 leading-snug text-ink transition-colors group-hover:text-brand">
            {n.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 flex-1 text-body-sm text-ink-muted">{n.excerpt}</p>
        </div>
      </article>
    </Link>
  );
}

function SmallItem({ n, index }: { n: NewsItem; index: number }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group flex gap-4">
      <HomeThumb n={n} index={index} className="aspect-square w-20 shrink-0 rounded-xl" />
      <div className="min-w-0">
        <h4 className="line-clamp-2 text-body-sm font-semibold text-ink transition-colors group-hover:text-brand">
          {n.title}
        </h4>
        <p className="mt-1 line-clamp-2 text-caption text-ink-muted">{n.excerpt}</p>
      </div>
    </Link>
  );
}

export async function HomeNews() {
  const items = await latestNews(5);
  const [featured, ...rest] = items;
  const secondFeatured = rest[0];
  const small = rest.slice(1, 4);

  if (!featured) return null;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="text-center">
          <h2 className="text-h2 text-ink">Berita Terbaru</h2>
          <p className="mt-3 text-body text-ink-muted">
            Dapatkan berita terkini dari RakanPay dan tips menarik lainnya.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            <Reveal>
              <FeaturedItem n={featured} index={0} />
            </Reveal>
            {secondFeatured ? (
              <Reveal delay={80}>
                <FeaturedItem n={secondFeatured} index={1} />
              </Reveal>
            ) : null}
          </div>

          {small.length > 0 ? (
            <div className="flex flex-col gap-5 divide-y divide-line lg:col-span-4">
              {small.map((n, i) => (
                <Reveal key={n.slug} delay={i * 70} className={i > 0 ? "pt-5" : ""}>
                  <SmallItem n={n} index={i + 2} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/berita"
            className="group inline-flex items-center gap-1.5 text-body-sm font-medium text-brand-strong underline-offset-4 transition-colors hover:underline"
          >
            Lihat Semua Berita
            <ArrowRight
              className="size-4 transition-transform duration-[180ms] group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
