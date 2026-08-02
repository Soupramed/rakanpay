import { Container } from "@/components/ui/Container";

/** Blok skeleton dasar dengan shimmer (dimatikan di reduced-motion via CSS). */
function Bar({ className }: { className?: string }) {
  return <div className={`rp-skeleton rounded-md ${className ?? ""}`} aria-hidden />;
}

/** Header halaman tiruan (menyamai PageHeader). */
function HeaderSkeleton() {
  return (
    <div className="border-b border-line bg-surface-2/60 py-12 md:py-16">
      <Container>
        <Bar className="h-3.5 w-40" />
        <Bar className="mt-5 h-9 w-full max-w-lg" />
        <Bar className="mt-3 h-4 w-full max-w-xl" />
      </Container>
    </div>
  );
}

function CardSkeleton({ media = false }: { media?: boolean }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)]">
      {media ? (
        <Bar className="-mx-6 -mt-6 mb-5 aspect-[16/9] rounded-none" />
      ) : (
        <Bar className="size-12 rounded-xl" />
      )}
      <Bar className="mt-4 h-5 w-2/3" />
      <Bar className="mt-3 h-3.5 w-full" />
      <Bar className="mt-2 h-3.5 w-4/5" />
    </div>
  );
}

/**
 * Skeleton daftar (grid) — dipakai loading.tsx rute produk/berita/promo.
 * `media` menampilkan placeholder gambar di atas kartu.
 */
export function ListPageSkeleton({
  count = 6,
  media = false,
}: {
  count?: number;
  media?: boolean;
}) {
  return (
    <div aria-busy role="status" aria-label="Memuat konten">
      <span className="sr-only">Memuat…</span>
      <HeaderSkeleton />
      <section className="py-14 md:py-20">
        <Container>
          {/* Baris filter tiruan */}
          <div className="flex flex-wrap gap-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Bar key={i} className="h-9 w-24 rounded-full" />
            ))}
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }).map((_, i) => (
              <CardSkeleton key={i} media={media} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

/** Skeleton tabel — dipakai loading.tsx rute /produk (menyamai ProductExplorer). */
export function ProductTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-busy role="status" aria-label="Memuat produk">
      <span className="sr-only">Memuat…</span>
      <HeaderSkeleton />
      <section className="py-14 md:py-20">
        <Container>
          <div className="rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-card)] md:p-6">
            <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
              <Bar className="h-10 w-40" />
              <div className="flex flex-wrap gap-3">
                <Bar className="h-10 w-64" />
                <Bar className="h-10 w-36" />
                <Bar className="h-10 w-36" />
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 py-1.5">
                  <Bar className="size-9 shrink-0 rounded-lg" />
                  <Bar className="h-4 w-full max-w-56" />
                  <Bar className="h-6 w-24 rounded-full" />
                  <Bar className="ml-auto h-6 w-20 shrink-0 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
