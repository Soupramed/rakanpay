"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SearchX } from "lucide-react";
import { NewsThumb } from "@/components/site/cards";
import { FilterChips } from "@/components/site/FilterChips";
import { EmptyState } from "@/components/site/EmptyState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatTanggal } from "@/lib/utils";
import type { NewsItem } from "@/lib/content";

const PER_PAGE = 6;

/** Kartu editorial datar (tanpa bingkai kartu) untuk grid daftar berita. */
function NewsListCard({ n }: { n: NewsItem }) {
  return (
    <Link href={`/berita/${n.slug}`} className="group block">
      <NewsThumb n={n} className="aspect-[16/10] rounded-card" />
      <div className="mt-4">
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
        <p className="mt-1.5 line-clamp-2 text-body-sm text-ink-muted">{n.excerpt}</p>
      </div>
    </Link>
  );
}

export function NewsExplorer({
  items,
  categories,
}: {
  items: NewsItem[];
  categories: readonly string[];
}) {
  const [cat, setCat] = useState("Semua");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PER_PAGE);

  const q = query.trim().toLowerCase();
  const bySearch = useMemo(
    () =>
      q
        ? items.filter(
            (n) =>
              n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q),
          )
        : items,
    [items, q],
  );

  const options = useMemo(() => ["Semua", ...categories], [categories]);
  const counts = useMemo(() => {
    const base: Record<string, number> = { Semua: bySearch.length };
    for (const c of categories) base[c] = bySearch.filter((n) => n.category === c).length;
    return base;
  }, [bySearch, categories]);

  const filtered = cat === "Semua" ? bySearch : bySearch.filter((n) => n.category === cat);
  const shown = filtered.slice(0, visible);

  function resetView(next: () => void) {
    setVisible(PER_PAGE);
    next();
  }

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <FilterChips
          options={options}
          value={cat}
          onChange={(v) => resetView(() => setCat(v))}
          counts={counts}
          label="Kategori berita"
        />
        <div className="relative w-full md:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-[1.05rem] -translate-y-1/2 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => resetView(() => setQuery(e.target.value))}
            placeholder="Cari berita…"
            aria-label="Cari berita"
            className="pl-10"
          />
        </div>
      </div>

      {shown.length > 0 ? (
        <>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((n) => (
              <NewsListCard key={n.slug} n={n} />
            ))}
          </div>
          {filtered.length > visible && (
            <div className="mt-10 flex justify-center">
              <Button variant="secondary" onClick={() => setVisible((v) => v + PER_PAGE)}>
                Muat lebih banyak
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-10">
          <EmptyState
            icon={<SearchX className="size-7" strokeWidth={1.5} aria-hidden />}
            title="Tidak ada berita yang cocok"
            description={
              q
                ? `Tidak ditemukan artikel untuk "${query.trim()}". Coba kata kunci lain.`
                : "Belum ada artikel di kategori ini."
            }
            action={
              <Button
                variant="secondary"
                onClick={() =>
                  resetView(() => {
                    setQuery("");
                    setCat("Semua");
                  })
                }
              >
                Atur ulang pencarian
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}
