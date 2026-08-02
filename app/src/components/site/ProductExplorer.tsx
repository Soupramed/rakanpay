"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ChevronLeft, ChevronRight, BadgeCheck, PackageSearch } from "lucide-react";
import { EmptyState } from "@/components/site/EmptyState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { iconMap } from "@/lib/icons";
import type { Product } from "@/lib/content";

const PAGE_SIZES = [5, 10, 25] as const;
const SORTS = [
  { value: "default", label: "Urutan bawaan" },
  { value: "az", label: "Nama A–Z" },
] as const;

/** Tombol/nomor halaman pagination bergaya "…": maks. angka tampil + halaman terakhir. */
function pageList(total: number): (number | "dots")[] {
  const maxVisible = 4;
  if (total <= maxVisible + 1) return Array.from({ length: total }, (_, i) => i + 1);
  return [...Array.from({ length: maxVisible }, (_, i) => i + 1), "dots", total];
}

const pagBtnClass =
  "grid size-9 shrink-0 place-items-center rounded-lg text-body-sm font-semibold text-ink bg-surface-2 " +
  "transition-colors duration-[180ms] hover:bg-line/70 disabled:pointer-events-none disabled:opacity-40 " +
  "aria-[current=page]:bg-brand aria-[current=page]:text-white";

/** Dropdown ringkas untuk toolbar (bukan field form) — lebar mengikuti konten. */
const selectClass =
  "h-11 rounded-btn border border-line bg-surface px-3.5 text-body-sm font-medium text-ink cursor-pointer " +
  "transition-[border-color,box-shadow] duration-[180ms] focus:border-brand focus:outline-none " +
  "focus:ring-2 focus:ring-brand/25";

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={selectClass}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function ProductExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: readonly string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [sort, setSort] = useState<(typeof SORTS)[number]["value"]>("default");
  const [pageSize, setPageSize] = useState<number>(10);
  const [page, setPage] = useState(1);

  function resetPage<T>(setter: (v: T) => void, v: T) {
    setter(v);
    setPage(1);
  }

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    let list = products;
    if (category !== "Semua") list = list.filter((p) => p.category === category);
    if (q) {
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q),
      );
    }
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "id"));
    return list;
  }, [products, category, q, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, totalPages);
  const start = filtered.length === 0 ? 0 : (current - 1) * pageSize + 1;
  const end = Math.min(current * pageSize, filtered.length);
  const shown = filtered.slice(start - 1, end);
  const pages = pageList(totalPages);

  const categoryOptions = useMemo(
    () => [{ value: "Semua", label: "Semua kategori" }, ...categories.map((c) => ({ value: c, label: c }))],
    [categories],
  );

  return (
    <div className="rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-card)] md:p-6">
      {/* Kontrol: entri per halaman, pencarian, sort, kategori */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 text-body-sm text-ink-muted">
          <span>Tampilkan</span>
          <SelectField
            label="Jumlah baris per halaman"
            value={String(pageSize)}
            onChange={(v) => resetPage(setPageSize, Number(v))}
            options={PAGE_SIZES.map((n) => ({ value: String(n), label: String(n) }))}
          />
          <span>entri</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full min-w-[15rem] sm:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-[1.05rem] -translate-y-1/2 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => resetPage(setQuery, e.target.value)}
              placeholder="Cari produk…"
              aria-label="Cari produk"
              className="pl-10"
            />
          </div>
          <SelectField
            label="Urutkan produk"
            value={sort}
            onChange={(v) => resetPage(setSort, v as typeof sort)}
            options={SORTS.map((s) => ({ value: s.value, label: s.label }))}
          />
          <SelectField
            label="Kategori produk"
            value={category}
            onChange={(v) => resetPage(setCategory, v)}
            options={categoryOptions}
          />
        </div>
      </div>

      {shown.length > 0 ? (
        <>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <caption className="sr-only">Daftar produk RakanPay</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-4 py-3 text-left text-caption font-semibold text-ink-muted">
                    No
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-caption font-semibold text-ink-muted">
                    Produk
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-caption font-semibold text-ink-muted">
                    Kategori
                  </th>
                  <th scope="col" className="px-4 py-3 text-right text-caption font-semibold text-ink-muted">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((p, i) => {
                  const Icon = iconMap[p.icon];
                  return (
                    <tr
                      key={p.slug}
                      className="border-b border-line transition-colors duration-[180ms] last:border-0 hover:bg-surface-2/60"
                    >
                      <td className="tnum px-4 py-3.5 text-body-sm text-ink-muted">{start + i}</td>
                      <td className="px-4 py-3.5">
                        <Link href={`/produk/${p.slug}`} className="group flex items-center gap-3">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand">
                            <Icon className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />
                          </span>
                          <span className="font-medium text-ink transition-colors group-hover:text-brand">
                            {p.title}
                          </span>
                        </Link>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center rounded-full bg-surface-2 px-2.5 py-1 text-caption font-medium text-ink-muted ring-1 ring-inset ring-line">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-50 px-3 py-1 text-caption font-semibold text-verified-strong">
                          <BadgeCheck className="size-3.5" strokeWidth={2} aria-hidden />
                          Tersedia
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="tnum text-caption text-ink-muted">
              Menampilkan {start}–{end} dari {filtered.length} produk
            </p>
            {totalPages > 1 && (
              <nav aria-label="Navigasi halaman produk" className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={current <= 1}
                  aria-label="Halaman sebelumnya"
                  className={pagBtnClass}
                >
                  <ChevronLeft className="size-4" strokeWidth={2} aria-hidden />
                </button>
                {pages.map((p, i) =>
                  p === "dots" ? (
                    <span key={`dots-${i}`} className="px-1 text-ink-muted" aria-hidden>
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPage(p)}
                      aria-current={p === current ? "page" : undefined}
                      className={pagBtnClass}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={current >= totalPages}
                  aria-label="Halaman berikutnya"
                  className={pagBtnClass}
                >
                  <ChevronRight className="size-4" strokeWidth={2} aria-hidden />
                </button>
              </nav>
            )}
          </div>
        </>
      ) : (
        <div className="mt-6">
          <EmptyState
            icon={<PackageSearch className="size-7" strokeWidth={1.5} aria-hidden />}
            title="Tidak ada produk yang cocok"
            description={
              q
                ? `Tidak ditemukan produk untuk "${query.trim()}". Coba kata kunci atau kategori lain.`
                : "Coba kategori lain, atau lihat semua layanan yang tersedia."
            }
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setCategory("Semua");
                  setPage(1);
                }}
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
