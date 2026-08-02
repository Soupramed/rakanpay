import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";

/**
 * Font di-self-host lewat next/font (Fase 5 — performa).
 *
 * Sebelumnya keduanya dimuat dari <link> eksternal (fonts.googleapis.com +
 * api.fontshare.com). Keduanya render-blocking di jalur kritis dan memakan
 * ~1,8 dtk pada audit Lighthouse mobile — penyebab utama FCP 3,2 dtk.
 * next/font menyalin berkas font ke origin sendiri, meng-inline @font-face,
 * dan mem-preload-nya → tak ada request lintas-origin, tak ada CLS.
 *
 * Efek samping bagus: CSP tak perlu lagi mengizinkan origin font eksternal.
 *
 * Clash Display di-self-host dari berkas woff2 di src/fonts (ITF Free Font
 * License mengizinkan penyematan webfont). Tampilan identik dengan sebelumnya.
 *
 * JetBrains Mono sengaja TIDAK dimuat: pemakaiannya hanya di /ui-kit (halaman
 * internal, noindex) — tak layak dibebankan ke setiap pengunjung. Di sana
 * cukup memakai mono bawaan sistem.
 */

export const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans-loaded",
});

export const fontDisplay = localFont({
  src: [
    { path: "../fonts/ClashDisplay-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ClashDisplay-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ClashDisplay-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ClashDisplay-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-display-loaded",
});
