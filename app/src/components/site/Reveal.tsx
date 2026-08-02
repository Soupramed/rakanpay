"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Elemen pembungkus (default div). Pakai "li"/"article" agar semantik tetap benar. */
  as?: ElementType;
  /** Jeda mulai (ms) untuk stagger antar item. */
  delay?: number;
  className?: string;
};

/**
 * Scroll reveal: translateY(16px) + fade saat masuk viewport (desain.md §6).
 *
 * Lantai kualitas: konten TERLIHAT penuh secara default (CSS tanpa data-reveal =
 * opacity 1). JS hanya "mempersenjatai" elemen yang masih di bawah lipatan —
 * elemen itu di luar layar, jadi menyembunyikannya tak menimbulkan kedip — lalu
 * menyetel data-reveal="shown" saat masuk viewport untuk memutar transisi sekali.
 * Tanpa JS, di crawler, tab tersembunyi/headless, atau reduced-motion, konten tak
 * pernah blank; animasi hanya penyempurna.
 */
export function Reveal({ children, as, delay = 0, className }: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Sudah terlihat saat mount → biarkan tampil apa adanya (tanpa "senam" masuk).
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    // Persenjatai: sembunyikan. Elemen ini di luar viewport → tanpa kedip.
    el.style.setProperty("--reveal-delay", `${delay}ms`);
    el.setAttribute("data-reveal", "pending");

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute("data-reveal", "shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} className={cn("rp-reveal", className)}>
      {children}
    </Tag>
  );
}
