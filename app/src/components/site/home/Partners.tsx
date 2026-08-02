import Image from "next/image";

/**
 * Logo diambil dari sumber publik lalu di-self-host di /public/images/partners —
 * bukan hotlink. `img-src` di CSP situs publik sengaja dikunci ke 'self' +
 * beberapa origin tepercaya saja (lihat lib/security/csp.ts); hotlink ke domain
 * eksternal akan diblokir browser.
 *
 * width/height memakai rasio asli tiap SVG (bukan kotak w-24 seragam) — logo
 * wordmark lebar (Microsoft) dan mark persegi (Airbnb) punya bobot optik yang
 * beda; memaksanya ke lebar sama membuat sebagian tampak kekecilan/berjarak.
 * Tinggi dikunci lewat class (h-6/h-7), lebar menyesuaikan otomatis.
 */
const partners = [
  { name: "Airbnb", src: "/images/partners/airbnb.svg", width: 320, height: 100 },
  { name: "HubSpot", src: "/images/partners/hubspot.svg", width: 106, height: 31 },
  { name: "Google", src: "/images/partners/google.svg", width: 272, height: 92 },
  { name: "Microsoft", src: "/images/partners/microsoft.svg", width: 338, height: 72 },
  { name: "Walmart", src: "/images/partners/walmart.svg", width: 120, height: 60 },
  { name: "FedEx", src: "/images/partners/fedex.svg", width: 120, height: 60 },
];

export function Partners() {
  return (
    <section className="border-y border-line bg-surface py-10">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <p className="text-center text-caption font-medium text-ink-muted">Bermitra Resmi Dengan</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {partners.map((p) => (
            <Image
              key={p.name}
              src={p.src}
              alt={p.name}
              width={p.width}
              height={p.height}
              className="h-6 w-auto shrink-0 transition-transform duration-[220ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-0.5 hover:scale-[1.06] sm:h-7"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
