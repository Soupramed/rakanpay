import type { Metadata } from "next";
import { deleteNews, toggleNewsPublish } from "@/actions/news";
import { RowActions } from "@/components/admin/RowActions";
import { AdminPageHead, EmptyRow, StatusPill } from "@/components/admin/ui";
import { adminListNews } from "@/lib/queries/admin";
import { formatTanggal } from "@/lib/utils";

export const metadata: Metadata = { title: "Berita" };

export default async function BeritaAdminPage() {
  const rows = await adminListNews();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead
        title="Berita"
        description="Tulis pengumuman & artikel. Hanya status Publish yang tampil di publik."
        actionHref="/admin/berita/new"
        actionLabel="Tambah berita"
      />
      {rows.length === 0 ? (
        <EmptyRow>Belum ada berita. Klik “Tambah berita”.</EmptyRow>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => {
            const published = r.status === "published";
            return (
              <li key={r.id} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-body font-semibold text-ink">{r.title}</p>
                    <StatusPill tone={published ? "published" : "draft"}>{published ? "Publish" : "Draft"}</StatusPill>
                  </div>
                  <p className="mt-0.5 text-caption text-ink-muted">
                    {r.category} · {r.published_at ? formatTanggal(r.published_at.slice(0, 10), true) : "belum terbit"}
                  </p>
                </div>
                <RowActions
                  id={r.id}
                  editHref={`/admin/berita/${r.id}/edit`}
                  previewHref={published ? `/berita/${r.slug}` : undefined}
                  active={published}
                  toggleAction={toggleNewsPublish}
                  toggleLabels={{ on: "Publikasikan", off: "Jadikan draft" }}
                  deleteAction={deleteNews}
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
