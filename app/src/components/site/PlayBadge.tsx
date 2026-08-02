import { site } from "@/lib/site";
import { storeUrl, type CtaLocation } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Badge Google Play sementara (aset resmi menunggu klien). On-palette,
 *  hindari reproduksi persis logo store. */
export function PlayBadge({
  className,
  location = "footer",
}: {
  className?: string;
  location?: CtaLocation;
}) {
  return (
    <a
      href={storeUrl(site.playStoreUrl, location)}
      target="_blank"
      rel="noopener noreferrer"
      data-ga-event="click_download"
      data-ga-location={location}
      className={cn(
        "inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 " +
          "transition-colors duration-[180ms] hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          d="M4 3.4v17.2a1 1 0 0 0 1.5.86l14.7-8.6a1 1 0 0 0 0-1.72L5.5 2.54A1 1 0 0 0 4 3.4Z"
          fill="var(--color-brand)"
        />
      </svg>
      {/*
        WCAG 2.5.3 (Label in Name). SENGAJA tanpa `aria-label`: nama aksesibel
        dirakit dari isi elemen, sehingga mustahil menyimpang dari teks yang
        terlihat. Versi ber-`aria-label` gagal audit — label dua baris di bawah
        tidak dipisah spasi, jadi teks terlihat terbaca "Dapatkan diGoogle Play"
        dan tidak cocok dengan label. `{" "}` di bawah memasok spasi itu; di flex
        container, node whitespace murni tidak dirender sebagai item, jadi tata
        letak tidak berubah. Pengguna perintah suara mengucap teks yang mereka
        lihat ("Dapatkan di Google Play") dan tetap cocok.
      */}
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[0.625rem] text-ink-on-navy">Dapatkan di</span>{" "}
        <span className="text-sm font-semibold text-white">Google Play</span>
      </span>
      <span className="sr-only"> — unduh aplikasi RakanPay</span>
    </a>
  );
}
