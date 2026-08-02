import type { Metadata } from "next";
import { deleteProduct, toggleProductActive } from "@/actions/products";
import { RowActions } from "@/components/admin/RowActions";
import { AdminPageHead, EmptyRow, StatusPill } from "@/components/admin/ui";
import { adminListProducts } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Produk" };

export default async function ProdukAdminPage() {
  const rows = await adminListProducts();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead
        title="Produk"
        description="Kelola daftar layanan. Nonaktifkan untuk menyembunyikan dari publik."
        actionHref="/admin/produk/new"
        actionLabel="Tambah produk"
      />
      {rows.length === 0 ? (
        <EmptyRow>Belum ada produk. Klik “Tambah produk”.</EmptyRow>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => (
            <li key={r.id} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-body font-semibold text-ink">{r.title}</p>
                  <StatusPill tone={r.is_active ? "active" : "inactive"}>{r.is_active ? "Aktif" : "Nonaktif"}</StatusPill>
                </div>
                <p className="mt-0.5 text-caption text-ink-muted">
                  {r.category} · /produk/{r.slug}
                </p>
              </div>
              <RowActions
                id={r.id}
                editHref={`/admin/produk/${r.id}/edit`}
                previewHref={r.is_active ? `/produk/${r.slug}` : undefined}
                active={r.is_active}
                toggleAction={toggleProductActive}
                toggleLabels={{ on: "Aktifkan", off: "Nonaktifkan" }}
                deleteAction={deleteProduct}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
