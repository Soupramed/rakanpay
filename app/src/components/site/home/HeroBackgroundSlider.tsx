"use client";

import { useEffect, useState } from "react";

const slides = [
  "/images/home/hero-bg-1.webp",
  "/images/home/hero-bg-2.webp",
  "/images/home/hero-bg-3.webp",
];

const INTERVAL_MS = 5000;

/**
 * Crossfade tiap 5 detik + Ken Burns halus (skala 1.05 → 1), sama seperti
 * ref desain (`hero-slider`/`.slide`). Overlay putih diberi gradasi: nyaris
 * pekat di ~110px teratas supaya navbar mengambang (teks gelap tanpa latar
 * saat di puncak halaman — lihat Navbar.tsx) tetap terbaca, lalu melonggar
 * jadi cukup tembus pandang supaya fotonya kelihatan, bukan cuma tekstur
 * samar.
 */
export function HeroBackgroundSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {slides.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${src})`,
            opacity: i === active ? 1 : 0,
            transform: i === active ? "scale(1)" : "scale(1.05)",
            transitionProperty: "opacity, transform",
            transitionDuration: "1500ms, 8000ms",
            transitionTimingFunction: "ease-in-out, ease-out",
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(251,252,254,0.95) 0px, rgba(251,252,254,0.95) 110px, rgba(255,255,255,0.68) 240px, rgba(255,255,255,0.62) 100%)",
        }}
      />
    </div>
  );
}
