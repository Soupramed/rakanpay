import Link from "next/link";
import { Home, Compass } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="konten">
        <section className="relative flex min-h-[72vh] items-center overflow-hidden pb-20 pt-28">
          <div
            aria-hidden
            className="rp-aurora pointer-events-none absolute left-1/2 top-0 -z-10 size-[38rem] -translate-x-1/2 rounded-full opacity-70"
            style={{ background: "radial-gradient(closest-side, rgba(27,99,255,0.14), transparent)" }}
          />
          <Container className="text-center">
            <p className="tnum text-display leading-none text-brand/25">404</p>
            <h1 className="mt-2 text-h1 text-balance text-ink">Halaman tidak ditemukan</h1>
            <p className="mx-auto mt-3 max-w-md text-pretty text-body text-ink-muted">
              Tautannya mungkin salah ketik atau kontennya sudah dipindahkan. Mari kembali ke jalur
              yang benar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href="/"
                size="lg"
                leftIcon={<Home className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />}
              >
                Ke Beranda
              </ButtonLink>
              <ButtonLink
                href="/produk"
                size="lg"
                variant="secondary"
                leftIcon={<Compass className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />}
              >
                Lihat Produk
              </ButtonLink>
            </div>

            <nav aria-label="Tautan cepat" className="mt-10">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-sm">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-medium text-ink-muted transition-colors hover:text-brand"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/kontak"
                    className="font-medium text-ink-muted transition-colors hover:text-brand"
                  >
                    Kontak
                  </Link>
                </li>
              </ul>
            </nav>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
