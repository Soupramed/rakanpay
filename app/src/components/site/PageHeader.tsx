import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/site/Breadcrumbs";

/**
 * Kepala halaman untuk daftar & halaman statis (Produk, Berita, Promo,
 * Tentang, Kontak). Menyediakan padding atas untuk membebaskan nav sticky.
 */
export function PageHeader({
  crumbs,
  title,
  description,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface-2/50 pb-10 pt-28 md:pb-14 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: "url(/images/pattern-damask.webp)",
          backgroundRepeat: "repeat",
          backgroundSize: "440px 440px",
        }}
      />
      <Container>
        <Breadcrumbs items={crumbs} />
        <h1 className="rp-rise mt-4 text-h1 text-ink">{title}</h1>
        {description && (
          <p className="rp-rise mt-3 max-w-2xl text-pretty text-body text-ink-muted">
            {description}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  );
}
