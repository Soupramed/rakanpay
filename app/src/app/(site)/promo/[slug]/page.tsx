import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgePercent, CalendarDays, Check, Play, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CopyButton, ShareButtons } from "@/components/site/share";
import { PromoCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { getPromo, getPromoSlugs, otherPromos } from "@/lib/queries/promos";
import { site } from "@/lib/site";
import { storeUrl } from "@/lib/analytics";
import { breadcrumbJsonLd, promoJsonLd } from "@/lib/seo";
import { formatPeriode } from "@/lib/utils";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getPromoSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPromo(slug);
  if (!p) return { title: "Promo tidak ditemukan" };
  return {
    title: p.title,
    description: p.desc,
    alternates: { canonical: `/promo/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.desc, url: `/promo/${p.slug}` },
  };
}

export default async function PromoDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getPromo(slug);
  if (!p) notFound();

  const active = p.status === "Aktif";
  const related = await otherPromos(p.slug, 3);

  return (
    <>
      <section className="pb-4 pt-28 md:pt-32">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label: "Promo", href: "/promo" },
              { label: p.title },
            ]}
          />

          {/* Banner promo */}
          <div
            className={`relative mt-6 overflow-hidden rounded-[1.5rem] px-6 py-10 md:px-10 md:py-14 ${
              active
                ? "bg-gradient-to-br from-brand to-brand-strong"
                : "bg-gradient-to-br from-[#5b6b86] to-navy"
            }`}
          >
            <BadgePercent
              className="absolute -right-6 -top-6 size-52 text-white/10"
              strokeWidth={1}
              aria-hidden
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={
                    active
                      ? "rounded-full bg-white px-3 py-1 text-caption font-semibold text-brand"
                      : "rounded-full bg-white/85 px-3 py-1 text-caption font-semibold text-ink-muted"
                  }
                >
                  {active ? "Promo aktif" : "Sudah berakhir"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-caption font-medium text-white">
                  <Tag className="size-3.5" strokeWidth={2} aria-hidden />
                  {p.tag}
                </span>
              </div>
              <h1 className="mt-5 max-w-2xl text-balance text-h1 text-white">{p.title}</h1>
              <p className="tnum mt-4 inline-flex items-center gap-2 text-body-sm text-white/85">
                <CalendarDays className="size-4" strokeWidth={1.75} aria-hidden />
                Periode {formatPeriode(p.startsAt, p.endsAt)}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Isi promo */}
      <section className="py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-pretty text-body text-ink-muted">{p.longDesc}</p>

            <h2 className="mt-10 text-h2 text-ink">Cara ikut promo</h2>
            <ol className="mt-5 flex flex-col gap-4">
              {p.mechanism.map((m, i) => (
                <li key={i} className="flex gap-4">
                  <span className="tnum grid size-8 shrink-0 place-items-center rounded-full bg-brand text-body-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-body text-ink">{m}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 text-h2 text-ink">Syarat &amp; ketentuan</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {p.terms.map((t, i) => (
                <li key={i} className="flex gap-3 text-body-sm text-ink-muted">
                  <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden />
                  <span className="text-pretty">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Aside */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)]">
                {p.code ? (
                  <div>
                    <p className="text-body-sm font-medium text-ink">Kode promo</p>
                    <div className="mt-2">
                      <CopyButton value={p.code} />
                    </div>
                    <p className="mt-2 text-caption text-ink-muted">
                      Masukkan kode ini saat bertransaksi di aplikasi.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-body-sm font-medium text-ink">Tanpa kode</p>
                    <p className="mt-1 text-caption text-ink-muted">
                      Promo berlaku otomatis selama periode aktif.
                    </p>
                  </div>
                )}

                <dl className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-body-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-muted">Status</dt>
                    <dd className={active ? "font-semibold text-verified" : "font-semibold text-ink-muted"}>
                      {active ? "Aktif" : "Berakhir"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-muted">Periode</dt>
                    <dd className="tnum text-right font-medium text-ink">
                      {formatPeriode(p.startsAt, p.endsAt)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-muted">Kategori</dt>
                    <dd className="font-medium text-ink">{p.tag}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <ButtonLink
                    href={storeUrl(site.playStoreUrl, "promo_detail")}
                    fullWidth
                    size="lg"
                    data-ga-event="click_download"
                    data-ga-location="promo_detail"
                    leftIcon={<Play className="size-[1.1rem] fill-current" strokeWidth={0} aria-hidden />}
                  >
                    {active ? "Ikut promo di aplikasi" : "Unduh aplikasi"}
                  </ButtonLink>
                </div>
              </div>

              <div className="mt-5 px-1">
                <ShareButtons title={p.title} />
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {/* PROMO LAIN */}
      <section className="border-t border-line bg-surface-2 py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-h2 text-ink">Promo lainnya</h2>
            <Link
              href="/promo"
              className="group inline-flex shrink-0 items-center gap-1 text-body-sm font-medium text-brand-strong underline-offset-4 transition-colors hover:underline"
            >
              Semua promo
              <ArrowRight
                className="size-4 transition-transform duration-[180ms] group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rp) => (
              <PromoCard key={rp.slug} p={rp} />
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-16 md:pt-20">
        <CtaBand
          title="Manfaatkan promo ini sebelum berakhir"
          subtitle="Unduh RakanPay, isi deposit, dan mulai transaksi untuk menikmati penawaran yang sedang berjalan."
          waText={`Halo RakanPay, saya ingin ikut promo "${p.title}".`}
        />
      </div>

      <JsonLd
        data={[
          promoJsonLd(p),
          breadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Promo", path: "/promo" },
            { name: p.title, path: `/promo/${p.slug}` },
          ]),
        ]}
      />
    </>
  );
}
