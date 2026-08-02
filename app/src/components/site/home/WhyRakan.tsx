import Image from "next/image";
import { Sparkles, Zap, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/site/Reveal";

const cards = [
  { title: "Desain Aplikasi Modern", src: "/images/home/why-card-1.webp", icon: Sparkles },
  { title: "Transaksi Super Cepat", src: "/images/home/why-card-2.webp", icon: Zap },
  { title: "Deposit Mudah & Fleksibel", src: "/images/home/why-card-3.webp", icon: Wallet },
];

/** Blok biru solid — bukan section putih lain. Beri jeda warna di antara
 *  deretan section terang supaya beranda tak terasa monoton. */
export function WhyRakan() {
  return (
    <section className="overflow-hidden bg-brand py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-h2 text-white">Dijamin aman, makin dekat meraih impian</h2>
            <p className="mt-4 text-body text-brand-100">
              Tiga alasan utama yang menjadikan kami pilihan terbaik para mitra bisnis digital di
              seluruh Indonesia. Transaksi cepat, desain modern, dan metode deposit yang lengkap
              untuk ketenangan pikiran Anda!
            </p>
            <ButtonLink href="/tentang-kami" variant="inverse" className="mt-6">
              Cari Tahu Selengkapnya
            </ButtonLink>
          </Reveal>
          <Reveal delay={80} className="relative aspect-square w-full overflow-hidden rounded-xl2 shadow-pop">
            <Image
              src="/images/home/why-main.webp"
              alt="Mengapa memilih RakanPay"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <Card interactive className="group flex h-full flex-col overflow-hidden">
                {/* Sumber 1:1 di-crop 4:5 (bukan 4:3) — memotong 4:3 memangkas
                 *  bagian atas/bawah ponsel; 4:5 menjaganya utuh dari poni ke tepi. */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
                  <Image
                    src={c.src}
                    alt={c.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[420ms] [transition-timing-function:var(--ease-out-quint)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center gap-3 p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand">
                    <c.icon className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h4 className="text-h3 text-ink">{c.title}</h4>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
