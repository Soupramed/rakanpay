import type { Metadata } from "next";
import { deletePromo, togglePromoPublish } from "@/actions/promos";
import { RowActions } from "@/components/admin/RowActions";
import { AdminPageHead, EmptyRow, StatusPill } from "@/components/admin/ui";
import { adminListPromos } from "@/lib/queries/admin";
import { formatPeriode } from "@/lib/utils";

export const metadata: Metadata = { title: "Promo" };

export default async function PromoAdminPage() {
  const rows = await adminListPromos();
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead
        title="Promo"
        description="Kelola penawaran. Promo publish yang lewat tanggal berakhir otomatis tersembunyi dari publik."
        actionHref="/admin/promo/new"
        actionLabel="Tambah promo"
      />
      {rows.length === 0 ? (
        <EmptyRow>Belum ada promo. Klik “Tambah promo”.</EmptyRow>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => {
            const published = r.status === "published";
            const expired = Boolean(r.ends_at && r.ends_at < today);
            return (
              <li key={r.id} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-body font-semibold text-ink">{r.title}</p>
                    <StatusPill tone={published ? "published" : "draft"}>{published ? "Publish" : "Draft"}</StatusPill>
                    {published && expired ? <StatusPill tone="expired">Kedaluwarsa</StatusPill> : null}
                  </div>
                  <p className="mt-0.5 text-caption text-ink-muted">
                    {r.tag ? `${r.tag} · ` : ""}
                    {formatPeriode(r.starts_at, r.ends_at ?? r.starts_at)}
                  </p>
                </div>
                <RowActions
                  id={r.id}
                  editHref={`/admin/promo/${r.id}/edit`}
                  previewHref={published && !expired ? `/promo/${r.slug}` : undefined}
                  active={published}
                  toggleAction={togglePromoPublish}
                  toggleLabels={{ on: "Publikasikan", off: "Jadikan draft" }}
                  deleteAction={deletePromo}
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
