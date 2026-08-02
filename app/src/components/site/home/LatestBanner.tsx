import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function LatestBanner() {
  return (
    <section className="pt-0 pb-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-5 rounded-xl2 bg-gradient-to-br from-brand to-brand-strong px-6 py-8 text-center shadow-[var(--shadow-btn-brand)] sm:flex-row sm:text-left sm:px-10">
          <div>
            <h3 className="text-h3 text-white">Produk Terkini</h3>
            <p className="mt-1 text-body-sm text-brand-100">
              Dapatkan update produk terkini dari RakanPay!
            </p>
          </div>
          <ButtonLink href="/produk" variant="inverse" size="md" className="shrink-0">
            Cek Sekarang
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
