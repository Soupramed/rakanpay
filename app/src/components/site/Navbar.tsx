"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Play } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks, site } from "@/lib/site";
import { storeUrl } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const playIcon = <Play className="size-4 fill-current" strokeWidth={0} aria-hidden />;

/** Jeda antar item saat menu terbuka (stagger). Saat menutup semua pergi bersamaan. */
const STAGGER_STEP_MS = 45;
const STAGGER_OFFSET_MS = 70;

/** Kelas gerak per-item: naik sedikit + fade. Delay-nya diatur inline. */
const itemMotion =
  "transition-[opacity,transform] ease-[var(--ease-out-quint)] motion-reduce:transition-none";

function staggerStyle(index: number, open: boolean) {
  // Membuka: item menyusul satu per satu. Menutup: serentak, biar tidak terasa lamban.
  return { transitionDelay: open ? `${STAGGER_OFFSET_MS + index * STAGGER_STEP_MS}ms` : "0ms" };
}

/**
 * Nav mengambang: di puncak halaman ia menyatu dengan hero (bar polos selebar
 * Container), lalu menyusut jadi "kapsul" melayang begitu halaman digulir.
 *
 * Dua sumbu state sengaja dipisah:
 *  - `scrolled` mengatur GEOMETRI (lebar, jarak atas, tinggi baris, radius).
 *  - `open`     mengatur PERMUKAAN (latar buram) + panel ponsel.
 * Kalau digabung, menekan tombol menu di puncak halaman ikut memicu bar
 * menyusut jadi kapsul — bar seolah "melompat" saat menu dibuka.
 *
 * Panel ponsel TIDAK boleh tinggal di dalam kapsul: shell itu `overflow-hidden`
 * dengan radius pill, jadi panel yang tumbuh di dalamnya akan terpotong bentuk
 * lensa — persis efek "ripple melingkar" yang memotong teks. Panel karenanya
 * berdiri sendiri di bawah bar (absolute, di luar alur) dan meluncur turun dari
 * BALIK bar; bar diberi `z-10` supaya selalu menutupi titik keluarnya.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Menu terbuka juga butuh bidang buram, tapi TANPA mengubah geometri bar.
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;

    // Mengunci scroll akan menghapus scrollbar; ganti lebarnya dengan padding
    // agar konten (dan header `fixed` di atasnya) tidak menggeser ~15px.
    const gutter = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    // Menu ini hanya hidup di bawah `md`. Kalau viewport melewati breakpoint
    // (rotasi layar / resize), panel disembunyikan CSS tapi state-nya tertinggal
    // terbuka — scroll body ikut terkunci selamanya. Tutup paksa.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => desktop.matches && setOpen(false);
    const onKeydown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);

    desktop.addEventListener("change", onBreakpoint);
    window.addEventListener("keydown", onKeydown);

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      desktop.removeEventListener("change", onBreakpoint);
      window.removeEventListener("keydown", onKeydown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Backdrop gelap + blur. `-z-10` menahannya di bawah bar & panel tapi tetap
          di atas konten, karena header sudah membentuk stacking context (z-40). */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 -z-10 bg-[color:rgba(14,27,46,0.32)] backdrop-blur-[3px]",
          "transition-opacity duration-300 ease-out motion-reduce:transition-none md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <div
        className={cn(
          "relative transition-[padding] duration-[var(--dur-ui)] ease-[var(--ease-out-quint)]",
          scrolled ? "px-3 pt-2.5 sm:pt-3" : "px-0 pt-0",
        )}
      >
        {/* z-10: bar selalu di atas panel, jadi panel terlihat keluar dari baliknya. */}
        <div
          className={cn(
            "relative z-10 mx-auto w-full overflow-hidden border transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-[var(--dur-ui)] ease-[var(--ease-out-quint)]",
            scrolled ? "max-w-[60rem] rounded-full border-line" : "max-w-[1200px] rounded-none border-transparent",
            solid
              ? "bg-[color:rgba(251,252,254,0.94)] shadow-pop backdrop-blur-xl supports-[backdrop-filter]:bg-[color:rgba(255,255,255,0.72)]"
              : "bg-transparent shadow-none",
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between gap-4 transition-[height,padding] duration-[var(--dur-ui)] ease-[var(--ease-out-quint)]",
              scrolled ? "h-14 px-4 sm:px-5" : "h-[4.25rem] px-5 sm:px-6 lg:px-8",
            )}
          >
            <Logo />

            <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-body-sm font-medium text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 md:flex">
              <ButtonLink href="/kontak" variant="secondary" size="sm">
                Hubungi
              </ButtonLink>
              <ButtonLink
                href={storeUrl(site.playStoreUrl, "navbar")}
                variant="primary"
                size="sm"
                data-ga-event="click_download"
                data-ga-location="navbar"
                leftIcon={playIcon}
              >
                Unduh Aplikasi
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="-mr-2 grid size-11 place-items-center rounded-lg text-ink transition-colors hover:bg-surface-2 md:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              <span className="relative grid size-6 place-items-center">
                <Menu
                  strokeWidth={1.75}
                  aria-hidden
                  className={cn(
                    "absolute size-6 transition-[opacity,transform] duration-[var(--dur-micro)] ease-[var(--ease-out-quint)]",
                    open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
                  )}
                />
                <X
                  strokeWidth={1.75}
                  aria-hidden
                  className={cn(
                    "absolute size-6 transition-[opacity,transform] duration-[var(--dur-micro)] ease-[var(--ease-out-quint)]",
                    open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Panel: `absolute` supaya header `fixed` tetap setinggi bar saja (kalau
            ikut alur, kotak header menutupi hero dan menelan klik di sana).
            `inset-x-0` menempel ke padding-box induk, jadi selokan kiri/kanan
            otomatis mengikuti state `scrolled`. */}
        <div id="menu-mobile" inert={!open} className="absolute inset-x-0 top-full md:hidden">
          <div
            className={cn(
              "origin-top border-line bg-[color:rgba(251,252,254,0.97)] shadow-pop backdrop-blur-xl supports-[backdrop-filter]:bg-[color:rgba(255,255,255,0.82)]",
              "transition-[opacity,transform] ease-[var(--ease-out-quint)] motion-reduce:transition-none",
              // Menempel di bawah bar saat di puncak; kartu melayang saat kapsul.
              scrolled ? "mt-2 rounded-[1.25rem] border" : "rounded-b-[1.5rem] border-b border-x-0 border-t-0",
              open
                ? "translate-y-0 opacity-100 duration-300"
                : "pointer-events-none -translate-y-3 opacity-0 duration-200",
            )}
          >
            <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain px-4 pb-6 pt-2">
              <nav aria-label="Navigasi utama (ponsel)" className="flex flex-col">
                {navLinks.map((l, i) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    style={staggerStyle(i, open)}
                    className={cn(
                      itemMotion,
                      "border-b border-line py-3.5 text-h3 font-medium text-ink",
                      open ? "translate-y-0 opacity-100 duration-[380ms]" : "translate-y-2 opacity-0 duration-150",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-3">
                <div
                  style={staggerStyle(navLinks.length, open)}
                  className={cn(
                    itemMotion,
                    open ? "translate-y-0 opacity-100 duration-[380ms]" : "translate-y-2 opacity-0 duration-150",
                  )}
                >
                  <ButtonLink
                    href={storeUrl(site.playStoreUrl, "navbar")}
                    variant="primary"
                    size="lg"
                    fullWidth
                    data-ga-event="click_download"
                    data-ga-location="navbar"
                    leftIcon={playIcon}
                    onClick={() => setOpen(false)}
                  >
                    Unduh Aplikasi
                  </ButtonLink>
                </div>
                <div
                  style={staggerStyle(navLinks.length + 1, open)}
                  className={cn(
                    itemMotion,
                    open ? "translate-y-0 opacity-100 duration-[380ms]" : "translate-y-2 opacity-0 duration-150",
                  )}
                >
                  <ButtonLink href="/kontak" variant="secondary" size="lg" fullWidth onClick={() => setOpen(false)}>
                    Hubungi CS
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
