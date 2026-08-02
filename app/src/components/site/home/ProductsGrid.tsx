import type { LucideIcon } from "lucide-react";
import { Smartphone, Wifi, Zap, WalletCards, ArrowLeftRight, ReceiptText, Gamepad2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/site/Reveal";

/**
 * Gradien berbeda per kategori (dari referensi asli) — ikon seragam biru di
 * semua 7 kartu bikin baris ini terasa datar. Warna di sini murni aksen
 * dekoratif kategori, bukan token brand, jadi dipertahankan sebagai literal.
 */
const items: { icon: LucideIcon; label: string; gradient: string }[] = [
  { icon: Smartphone, label: "Pulsa", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
  { icon: Wifi, label: "Paket Data", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
  { icon: Zap, label: "Token Listrik", gradient: "linear-gradient(135deg, #10B981, #059669)" },
  { icon: WalletCards, label: "Top Up E-Wallet", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
  { icon: ArrowLeftRight, label: "Transfer Antar Bank", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
  { icon: ReceiptText, label: "Layanan PPOB", gradient: "linear-gradient(135deg, #06B6D4, #0891B2)" },
  { icon: Gamepad2, label: "Top Up & Voucher Game", gradient: "linear-gradient(135deg, #F97316, #EA580C)" },
];

export function ProductsGrid() {
  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-12">
      <Container>
        <div className="text-center">
          <h2 className="text-h2 text-ink">Produk Unggulan Untuk Usahamu</h2>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-7 sm:gap-x-10">
          {items.map((it, i) => (
            <Reveal
              key={it.label}
              delay={(i % 7) * 50}
              className="group flex w-20 flex-col items-center gap-2.5 text-center transition-transform duration-200 hover:-translate-y-1"
            >
              <span
                className="grid size-[4.5rem] place-items-center rounded-2xl text-white shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)]"
                style={{ background: it.gradient }}
              >
                <it.icon className="size-7" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-caption font-semibold text-ink">{it.label}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
