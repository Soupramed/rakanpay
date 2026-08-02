"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";

const testimonials = [
  {
    quote:
      "Sejak pakai RakanPay, transaksi jadi lebih cepat dan harga sangat kompetitif. Pelanggan saya pun semakin puas!",
    name: "Usma Fatimayah",
    role: "Pemilik Konter Pulsa",
    photo: "/images/home/testimoni-1.webp",
  },
  {
    quote:
      "Deposit mudah, transaksi lancar, dan customer service yang responsif. Sangat recommended untuk yang mau mulai bisnis pulsa!",
    name: "Ahmad Hidayat",
    role: "Agen Pulsa & PPOB",
    photo: "/images/home/testimoni-2.webp",
  },
  {
    quote:
      "Aplikasinya ringan dan simpel. Saya bisa jualan pulsa, paket data, dan bayar tagihan PPOB dari mana saja. Top banget!",
    name: "Siti Rahayu",
    role: "Reseller Online",
    photo: "/images/home/testimoni-3.webp",
  },
];

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-ts-card]");
    const width = (card?.offsetWidth ?? track.clientWidth) + 24;
    track.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col items-end justify-between gap-4 sm:flex-row">
          <div>
            <p className="eyebrow text-brand-strong">TESTIMONI</p>
            <h2 className="mt-2 text-h2 text-ink">Cerita dari Mitra RakanPay</h2>
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Testimoni sebelumnya"
              className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface-2"
            >
              <ChevronLeft className="size-5" strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Testimoni berikutnya"
              className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface-2"
            >
              <ChevronRight className="size-5" strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              data-ts-card
              className="grid w-[20rem] shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface shadow-card sm:w-[36rem] sm:grid-cols-2"
            >
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <Quote className="size-9 text-line" fill="currentColor" strokeWidth={0} aria-hidden />
                <p className="mt-4 text-body text-ink">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5">
                  <p className="text-body-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-caption text-ink-muted">{t.role}</p>
                </div>
              </div>
              <div className="relative min-h-[12rem]">
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  sizes="(max-width: 640px) 320px, 288px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
