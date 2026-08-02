import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgePercent, CalendarDays, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { iconMap } from "@/lib/icons";
import { formatTanggal, formatPeriode } from "@/lib/utils";
import type { Product, Promo, NewsItem } from "@/lib/content";

export function ProductCard({ p }: { p: Product }) {
  const Icon = iconMap[p.icon];
  return (
    <Link href={`/produk/${p.slug}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand transition-colors duration-[180ms] group-hover:bg-brand group-hover:text-white">
            <Icon className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="rounded-full bg-surface-2 px-2.5 py-1 text-caption font-medium text-ink-muted ring-1 ring-inset ring-line">
            {p.category}
          </span>
        </div>
        <h3 className="mt-4 text-h3 text-ink">{p.title}</h3>
        <p className="mt-1.5 flex-1 text-body-sm text-ink-muted">{p.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-body-sm font-medium text-brand">
          Selengkapnya
          <ArrowRight
            className="size-4 transition-transform duration-[180ms] group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </span>
      </Card>
    </Link>
  );
}

export function PromoCard({ p }: { p: Promo }) {
  const active = p.status === "Aktif";
  return (
    <Link href={`/promo/${p.slug}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col overflow-hidden">
        <div
          className={`relative aspect-[16/9] overflow-hidden ${
            active
              ? "bg-gradient-to-br from-brand to-brand-strong"
              : "bg-gradient-to-br from-[#5b6b86] to-navy"
          }`}
        >
          {p.image ? (
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              className="object-cover"
            />
          ) : null}
          <BadgePercent
            className="absolute -right-6 -top-6 size-40 text-white/10"
            strokeWidth={1.25}
            aria-hidden
          />
          <span className="absolute left-4 top-4">
            <span
              className={
                active
                  ? "rounded-full bg-white px-2.5 py-1 text-caption font-semibold text-brand"
                  : "rounded-full bg-white/85 px-2.5 py-1 text-caption font-semibold text-ink-muted"
              }
            >
              {p.status}
            </span>
          </span>
          <span className="absolute bottom-4 left-4 text-body-sm font-semibold text-white/90">
            {p.tag}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-h3 text-ink transition-colors group-hover:text-brand">{p.title}</h3>
          <p className="mt-1.5 text-body-sm text-ink-muted">{p.desc}</p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tnum inline-flex items-center gap-1.5 text-caption text-ink-muted">
                <CalendarDays className="size-3.5" strokeWidth={1.75} aria-hidden />
                {formatPeriode(p.startsAt, p.endsAt)}
              </span>
              {p.code ? (
                <span className="tnum rounded-md border border-dashed border-line px-2 py-1 text-caption font-semibold text-ink">
                  {p.code}
                </span>
              ) : null}
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-caption font-semibold text-brand">
              Lihat detail
              <ArrowRight
                className="size-3.5 transition-transform duration-[180ms] group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

/** Thumbnail berita: gambar terunggah bila ada, jika tidak motif ikon kategori. */
export function NewsThumb({
  n,
  className,
  priority = false,
}: {
  n: NewsItem;
  className?: string;
  /** Set true untuk cover di atas lipatan (LCP halaman artikel). */
  priority?: boolean;
}) {
  const Icon = iconMap[n.cover];
  if (n.image) {
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className ?? ""}`}>
        <Image
          src={n.image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br from-surface-2 to-brand-50 ${className ?? ""}`}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(27,99,255,0.10) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <Icon className="relative size-9 text-brand/70" strokeWidth={1.5} aria-hidden />
    </div>
  );
}

export function NewsRow({ n }: { n: NewsItem }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group block">
      <article className="flex gap-4 py-5">
        <NewsThumb n={n} className="aspect-square w-20 shrink-0 rounded-xl sm:w-24" />
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 text-caption text-ink-muted">
            <span className="rounded-full bg-surface-2 px-2 py-0.5 font-medium ring-1 ring-inset ring-line">
              {n.category}
            </span>
            <time className="tnum" dateTime={n.date}>
              {formatTanggal(n.date)}
            </time>
          </div>
          <h3 className="mt-2 text-h3 leading-snug text-ink transition-colors group-hover:text-brand">
            {n.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-body-sm text-ink-muted">{n.excerpt}</p>
        </div>
      </article>
    </Link>
  );
}

export function NewsCard({ n }: { n: NewsItem }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group block h-full">
      <Card interactive className="flex h-full flex-col overflow-hidden">
        <NewsThumb n={n} className="aspect-[16/10]" />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2.5 text-caption text-ink-muted">
            <span className="rounded-full bg-surface-2 px-2 py-0.5 font-medium ring-1 ring-inset ring-line">
              {n.category}
            </span>
            <time className="tnum" dateTime={n.date}>
              {formatTanggal(n.date, true)}
            </time>
          </div>
          <h3 className="mt-2.5 text-h3 leading-snug text-ink transition-colors group-hover:text-brand">
            {n.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 flex-1 text-body-sm text-ink-muted">{n.excerpt}</p>
          <span className="tnum mt-4 inline-flex items-center gap-1.5 text-caption text-ink-muted">
            <Clock className="size-3.5" strokeWidth={1.75} aria-hidden />
            {n.readMinutes} menit baca
          </span>
        </div>
      </Card>
    </Link>
  );
}

/** Kartu berita utama (menonjol) untuk kepala daftar berita. */
export function FeaturedNewsCard({ n }: { n: NewsItem }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group block">
      <Card interactive className="grid overflow-hidden md:grid-cols-2">
        <NewsThumb n={n} className="aspect-[16/10] md:aspect-auto md:min-h-[18rem]" />
        <div className="flex flex-col justify-center p-6 md:p-8">
          <div className="flex items-center gap-2.5 text-caption text-ink-muted">
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-medium text-brand-strong ring-1 ring-inset ring-brand/15">
              {n.category}
            </span>
            <time className="tnum" dateTime={n.date}>
              {formatTanggal(n.date)}
            </time>
          </div>
          {/* h2, bukan h3: kartu ini muncul persis di bawah <h1> /berita tanpa
              section heading di antaranya — h3 akan melompati level (WCAG 1.3.1). */}
          <h2 className="mt-3 text-h2 text-ink transition-colors group-hover:text-brand">
            {n.title}
          </h2>
          <p className="mt-3 text-body text-ink-muted">{n.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-medium text-brand">
            Baca selengkapnya
            <ArrowRight
              className="size-4 transition-transform duration-[180ms] group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </span>
        </div>
      </Card>
    </Link>
  );
}
