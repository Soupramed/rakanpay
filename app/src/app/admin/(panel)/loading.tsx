/**
 * Batas Suspense untuk SELURUH panel admin (produk, berita, promo, kontak, …).
 * Tanpa ini navigasi antar-tab memblokir: browser menahan halaman lama sampai
 * query selesai. Dengan ini shell + skeleton dikirim seketika, isi menyusul.
 */
export default function PanelLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <span className="sr-only">Memuat…</span>

      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2.5">
          <div className="h-7 w-40 animate-pulse rounded-md bg-surface-2" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-surface-2" />
        </div>
        <div className="h-9 w-32 animate-pulse rounded-btn bg-surface-2" />
      </div>

      <ul className="flex flex-col gap-3">
        {[0, 1, 2, 3].map((i) => (
          <li
            key={i}
            className="flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-4"
          >
            <div className="flex w-full flex-col gap-2.5">
              <div className="h-4 w-1/3 animate-pulse rounded bg-surface-2" />
              <div className="h-3 w-1/4 animate-pulse rounded bg-surface-2" />
            </div>
            <div className="h-8 w-24 shrink-0 animate-pulse rounded-btn bg-surface-2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
