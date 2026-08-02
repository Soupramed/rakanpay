import Image from "next/image";
import { User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroBackgroundSlider } from "@/components/site/home/HeroBackgroundSlider";

function FloatingBubble({ className }: { className?: string }) {
  return (
    <div
      className={
        "absolute flex items-center gap-3 rounded-2xl border border-line bg-surface/95 p-3 shadow-pop backdrop-blur " +
        className
      }
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
        <User className="size-4" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="flex flex-col gap-1.5">
        <span className="h-2 w-16 rounded-full bg-line" />
        <span className="h-2 w-10 rounded-full bg-line" />
      </div>
    </div>
  );
}

/**
 * Latar hero: 3 foto bertema bisnis digital/UMKM yang crossfade tiap 5 detik
 * (lihat HeroBackgroundSlider), bukan foto stok acak (meja/kedai kopi) —
 * dipilih relevan ke konteks RakanPay. Overlay putih bergradasi menjaga
 * navbar (teks gelap tanpa latar saat di puncak halaman, lihat Navbar.tsx)
 * dan judul/paragraf di bawah ini tetap terbaca, sambil membiarkan foto
 * cukup terlihat (bukan cuma tekstur nyaris tak kasat mata).
 */
export function HeroSlider() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <HeroBackgroundSlider />

      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="text-balance text-display text-ink">
            Mulai Langkah Cerdas untuk Bisnis Pulsa yang Lebih Sukses
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-body text-ink-muted">
            Kini saatnya mengembangkan bisnis pulsa secara cerdas dan menguntungkan dengan
            dukungan terpercaya untuk pertumbuhan usaha secara berkelanjutan dengan layanan
            efisien dan harga kompetitif.
          </p>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-[2rem] border border-line shadow-phone">
            <Image
              src="/images/home/hero-mockup.webp"
              alt="Tampilan aplikasi RakanPay"
              fill
              priority
              sizes="(max-width: 1024px) 60vw, 320px"
              className="object-cover"
            />
          </div>
          <FloatingBubble className="-left-2 top-4 sm:left-2 sm:top-8" />
          <FloatingBubble className="-right-2 bottom-4 sm:right-2 sm:bottom-10" />
        </div>
      </Container>
    </section>
  );
}
