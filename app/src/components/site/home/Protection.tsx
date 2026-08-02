import type { LucideIcon } from "lucide-react";
import { Clock, ShieldCheck, Smartphone, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";

const cards: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Clock, title: "Transaksi Cepat", desc: "Transaksi instan tanpa ribet dan delay." },
  { icon: ShieldCheck, title: "Keamanan Terjamin", desc: "Sistem terenkripsi, terjamin dan terpercaya." },
  { icon: Smartphone, title: "Praktis Digunakan", desc: "Bisa kapan saja di mana saja lewat genggaman." },
  { icon: CheckCircle2, title: "Garansi Saldo", desc: "Uang kembali jika terjadi kegagalan sistem." },
];

/** Blok navy solid — pasangan warna dengan WhyRakan (biru) di atasnya,
 *  memberi dua titik jeda warna yang berbeda di sepanjang beranda. */
export function Protection() {
  return (
    <section className="overflow-hidden bg-navy py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow text-brand-100">PENGHARGAAN &amp; KEAMANAN</span>
            <h2 className="mt-3 text-h2 text-white">Bayar dengan Mudah Bersama RakanPay</h2>
            <p className="mt-4 text-body text-ink-on-navy">
              Dengan sistem keamanan tingkat lanjut dan enkripsi berlapis, RakanPay memberikan
              perlindungan penuh untuk setiap transaksi digital Anda. Kami memastikan data pribadi
              dan finansial Anda selalu terjaga kerahasiaannya. Nikmati ketenangan pikiran dengan
              garansi saldo kembali jika terjadi transaksi yang tidak sah.
            </p>
          </Reveal>
          <Reveal delay={80} className="relative aspect-[3/4] w-full overflow-hidden rounded-xl2 shadow-pop">
            <Image
              src="/images/home/protection-poster.webp"
              alt="Keamanan transaksi RakanPay"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 70}
              className="group flex flex-col items-center rounded-xl2 bg-surface p-7 text-center shadow-pop transition-[transform,box-shadow] duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] hover:-translate-y-2"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-50 text-brand transition-transform duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:rotate-6 group-hover:scale-110">
                <c.icon className="size-6" strokeWidth={1.75} aria-hidden />
              </span>
              <h4 className="mt-4 text-body font-semibold text-ink">{c.title}</h4>
              <p className="mt-1.5 text-body-sm text-ink-muted">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
