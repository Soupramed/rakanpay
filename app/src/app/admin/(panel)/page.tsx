import type { Metadata } from "next";
import Link from "next/link";
import { Boxes, Inbox, Megaphone, Newspaper, Plus } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { adminCounts } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const c = await adminCounts();
  const stats = [
    { label: "Produk aktif", value: c.productsActive, icon: Boxes, href: "/admin/produk" },
    { label: "Berita terbit", value: c.newsPublished, icon: Newspaper, href: "/admin/berita" },
    { label: "Promo berjalan", value: c.promosRunning, icon: Megaphone, href: "/admin/promo" },
    { label: "Kontak baru", value: c.contactsNew, icon: Inbox, href: "/admin/kontak" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-h2 text-ink">Dashboard</h1>
        <p className="mt-1.5 text-body-sm text-ink-muted">Ringkasan konten & pesan masuk.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-xs)] transition-colors hover:border-brand/40"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="tnum text-h1 font-semibold text-ink">{s.value}</span>
              </div>
              <p className="mt-3 text-body-sm text-ink-muted">{s.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-card border border-line bg-surface p-6">
        <h2 className="text-h3 text-ink">Aksi cepat</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/promo/new" className={buttonClass({ size: "sm" })}>
            <Plus className="size-4" strokeWidth={2} aria-hidden />
            Tambah promo
          </Link>
          <Link href="/admin/berita/new" className={buttonClass({ size: "sm", variant: "secondary" })}>
            <Plus className="size-4" strokeWidth={2} aria-hidden />
            Tambah berita
          </Link>
          <Link href="/admin/produk/new" className={buttonClass({ size: "sm", variant: "secondary" })}>
            <Plus className="size-4" strokeWidth={2} aria-hidden />
            Tambah produk
          </Link>
        </div>
      </div>
    </div>
  );
}
