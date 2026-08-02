import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/seo";
import { fontDisplay, fontSans } from "@/lib/fonts";

const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // JANGAN taruh `alternates.canonical` di sini: metadata root diwarisi, jadi
  // setiap halaman yang tak menimpanya akan mengaku kanonik = "/" (Lighthouse
  // menandainya "rel=canonical tidak valid"). Kanonik diset per halaman.
  title: {
    default: "RakanPay — Agen Pulsa & PPOB dalam satu aplikasi",
    template: "%s · RakanPay",
  },
  description: site.descriptionShort,
  applicationName: "RakanPay",
  keywords: [
    "agen pulsa",
    "PPOB",
    "token PLN",
    "QRIS toko",
    "e-Toll",
    "deposit pulsa",
    "RakanPay",
    "Rakan Ponsel Digital",
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "RakanPay",
    url: SITE_URL,
    title: "RakanPay — Bisnis pulsa yang berjalan mulus",
    description: site.descriptionShort,
  },
  twitter: {
    card: "summary_large_image",
    title: "RakanPay — Bisnis pulsa yang berjalan mulus",
    description: site.descriptionShort,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Verifikasi Search Console metode "HTML tag" (kosongkan bila pakai metode DNS).
  ...(verification ? { verification: { google: verification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#1b63ff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`h-full ${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="min-h-full antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white focus:shadow-[var(--shadow-pop)]"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
