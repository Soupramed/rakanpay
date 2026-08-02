import { Download, Users, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { cn } from "@/lib/utils";

const stats: { icon: LucideIcon; value: number; label: string; desc: string; featured?: boolean }[] = [
  {
    icon: Download,
    value: 1_000_000,
    label: "Downloads",
    desc: "Lebih dari 1 juta pengguna telah mengunduh aplikasi RakanPay dari Play Store.",
  },
  {
    icon: Users,
    value: 100_000,
    label: "Mitra Terdaftar",
    desc: "Lebih dari 100 ribu mitra terdaftar dan aktif menggunakan layanan kami setiap hari.",
    featured: true,
  },
  {
    icon: TrendingUp,
    value: 1_000_000,
    label: "Transaksi / Bulan",
    desc: "Lebih dari 1 juta transaksi berhasil diproses setiap bulannya melalui platform kami.",
  },
];

export function StatsSection() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h2 text-ink">
            Dipercaya Jutaan Pengguna,
            <br />
            Menjangkau Lebih Banyak Peluang
          </h2>
          <p className="mt-3 text-body text-ink-muted">
            Bergabung dengan komunitas terbesar platform pembayaran digital di Indonesia.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div
                className={cn(
                  "group relative flex h-full flex-col items-center overflow-hidden rounded-xl2 border border-brand/10 bg-surface p-8 text-center shadow-card transition-[transform,box-shadow] duration-300 [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-2 hover:shadow-card-hover",
                  s.featured && "border-brand/25 shadow-card-hover",
                )}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] scale-x-0 bg-gradient-to-r from-brand to-[#60a5fa] transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="grid size-[4.5rem] place-items-center rounded-full bg-gradient-to-br from-brand-50 to-brand-100 text-brand transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-strong group-hover:text-white">
                  <s.icon className="size-[1.7rem]" strokeWidth={1.75} aria-hidden />
                </span>
                <p className="tnum mt-5 text-h1 text-ink">
                  <CountUp to={s.value} />
                  <span className="text-brand">+</span>
                </p>
                <p className="mt-1 text-body-sm font-semibold text-brand">{s.label}</p>
                <div className="mt-4 h-0.5 w-10 rounded-full bg-gradient-to-r from-brand to-[#60a5fa] opacity-50" aria-hidden />
                <p className="mt-4 text-body-sm text-ink-muted">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
