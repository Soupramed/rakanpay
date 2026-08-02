"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  to: number;
  decimals?: number;
  suffix?: string;
  /** Durasi animasi (ms). */
  duration?: number;
  className?: string;
};

const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

function format(value: number, decimals: number) {
  return value.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Count-up sekali saat masuk viewport (desain.md §6). SSR & reduced-motion
 * langsung menampilkan nilai akhir — tak pernah menahan konten.
 */
export function CountUp({ to, decimals = 0, suffix = "", duration = 1500, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(to); // SSR = nilai final

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        setDisplay(to * easeOutQuint(t));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDisplay(0);
          run();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {format(display, decimals)}
      {suffix}
    </span>
  );
}
