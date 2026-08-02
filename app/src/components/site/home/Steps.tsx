import type { LucideIcon } from "lucide-react";
import { Download, UserPlus, TrendingUp, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";

const steps: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Download,
    title: "Unduh Aplikasinya",
    desc: "Unduh Aplikasi RakanPay melalui Google Play Store. Gratis dan mudah digunakan bahkan untuk pemula.",
  },
  {
    icon: UserPlus,
    title: "Buat Akun & Isi Saldo",
    desc: "Selesaikan pendaftaran akun baru di Aplikasi RakanPay. Isi saldo deposit menggunakan berbagai metode pembayaran.",
  },
  {
    icon: TrendingUp,
    title: "Transaksi Jual Lebih Mudah",
    desc: "Mulai transaksi penjualan pulsa, paket data, token listrik, dan berbagai produk digital lainnya.",
  },
  {
    icon: CheckCircle2,
    title: "Verifikasi Akun, Biar Aman",
    desc: "Lakukan verifikasi akun Anda agar transaksi lebih aman dan fitur lengkap dapat digunakan.",
  },
];

export function Steps() {
  return (
    <section className="bg-surface-2 py-16 md:py-24">
      <Container>
        <div className="text-center">
          <h2 className="text-h2 text-ink">
            Mulai Perjalanan Bisnis Bareng
            <br />
            RakanPay
          </h2>
          <p className="mt-3 text-body text-ink-muted">
            Ikuti 4 langkah mudah untuk memulai bisnis pulsa dan produk digital Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 70}
              className="group rounded-card border border-line bg-surface p-6 text-center shadow-card transition-[transform,box-shadow] duration-300 [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:border-brand/20 hover:shadow-card-hover"
            >
              <span className="mx-auto grid size-8 place-items-center rounded-full bg-brand text-caption font-bold text-white">
                {i + 1}
              </span>
              <span className="mx-auto mt-4 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-strong group-hover:text-white">
                <s.icon className="size-6" strokeWidth={1.75} aria-hidden />
              </span>
              <h4 className="mt-4 text-h3 text-ink">{s.title}</h4>
              <p className="mt-1.5 text-body-sm text-ink-muted">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
