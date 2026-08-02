"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID, gaEnabled, type GaEvent, trackEvent } from "@/lib/analytics";

/**
 * GA4 + pelacakan konversi (prd.md §5.1).
 *
 * Klik dilacak lewat **event delegation**: satu listener di document menangkap
 * klik pada elemen ber-`data-ga-event`. Konsekuensinya semua CTA (PlayBadge,
 * CtaBand, Navbar, Footer…) tetap Server Component — cukup tambah atribut,
 * tanpa "use client" dan tanpa bundle JS tambahan per tombol.
 *
 * Tidak merender apa pun bila NEXT_PUBLIC_GA_ID kosong.
 */
export function Analytics() {
  useEffect(() => {
    if (!gaEnabled) return;

    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-ga-event]");
      if (!target) return;
      const event = target.dataset.gaEvent as GaEvent | undefined;
      if (!event) return;
      trackEvent(event, {
        location: target.dataset.gaLocation ?? "unknown",
        channel: target.dataset.gaChannel,
      });
    }

    // Fase capture: tetap tercatat walau handler lain memanggil stopPropagation.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!gaEnabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
