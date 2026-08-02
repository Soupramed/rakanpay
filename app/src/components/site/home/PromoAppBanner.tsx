import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";
import { PlayBadge } from "@/components/site/PlayBadge";
import { LogoMark } from "@/components/ui/Logo";

export function PromoAppBanner() {
  return (
    <section className="py-10">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-navy px-6 py-12 md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: "radial-gradient(52% 62% at 15% 0%, rgba(27,99,255,0.32), transparent 70%)",
            }}
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2">
                <LogoMark />
                <span className="font-display text-[1.1rem] font-semibold text-white">RakanPay</span>
              </div>
              <h2 className="mt-4 text-balance text-h1 text-white">Baru! Aplikasi RakanPay</h2>
              <p className="mt-3 max-w-md text-pretty text-body text-ink-on-navy">
                Aplikasi ringan untuk transaksi ke mana aja dan bayar apa aja. Unduh aplikasi
                RakanPay sekarang!
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <PlayBadge location="beranda_cta" />
              </div>
              <p className="mt-6 inline-flex items-center gap-1.5 text-body-sm text-ink-on-navy">
                <ShieldCheck className="size-4 text-verified" strokeWidth={1.75} aria-hidden />
                RakanPay aman
              </p>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-[1.75rem] border border-white/10">
              <Image
                src="/images/home/promo-mockup.webp"
                alt="Tampilan aplikasi RakanPay"
                fill
                sizes="(max-width: 1024px) 60vw, 280px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
