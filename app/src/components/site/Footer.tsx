import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { PlayBadge } from "@/components/site/PlayBadge";
import { site, socials } from "@/lib/site";
import { waLink } from "@/lib/utils";

/** Ikon sosial: lucide-react tidak menyediakan mark brand — glyph digambar manual
 *  (satu gaya guratan, konsisten dengan LogoMark). */
function SocialIcon({ d, viewBox = "0 0 24 24" }: { d: string; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} className="size-[18px]" fill="currentColor" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Instagram",
    href: socials.instagram,
    d: "M12 2c2.7 0 3.05.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.55.55.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.07.06 1.42.06 4.12s-.01 3.05-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.07.05-1.42.06-4.12.06s-3.05-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.05 2 14.7 2 12s.01-3.05.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76a4.9 4.9 0 0 1 1.76-1.15c.64-.25 1.37-.42 2.43-.47C8.95 2.01 9.3 2 12 2Zm0 2.7A5.3 5.3 0 1 0 12 17.3 5.3 5.3 0 0 0 12 4.7Zm0 8.74a3.44 3.44 0 1 1 0-6.88 3.44 3.44 0 0 1 0 6.88Zm5.5-8.96a1.24 1.24 0 1 1-2.48 0 1.24 1.24 0 0 1 2.48 0Z",
  },
  {
    label: "Facebook",
    href: socials.facebook,
    d: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  },
  {
    label: "TikTok",
    href: socials.tiktok,
    d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.11.63 2.89 2.89 0 0 1 2.4-4.51c.28 0 .54.04.79.1v-3.52a6.34 6.34 0 0 0-6.34 6.35 6.34 6.34 0 0 0 10.85 4.43 6.29 6.29 0 0 0 1.85-4.43v-7a8.16 8.16 0 0 0 4.77 1.53V6.7a4.84 4.84 0 0 1-1.99-.01Z",
  },
  {
    label: "YouTube",
    href: socials.youtube,
    d: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43ZM9.75 15.02V8.48l5.75 3.27-5.75 3.27Z",
  },
];

const layananLinks = [
  { label: "Support Live Chat", href: waLink(site.whatsapp, "Halo RakanPay, saya ingin bertanya soal aplikasi.") },
  { label: "QRIS Merchant", href: "/produk" },
  { label: "Pusat Bantuan", href: "/kontak" },
];

const lainnyaLinks = [
  { label: "Kebijakan Privasi", href: "#" },
  { label: "Syarat dan Ketentuan", href: "#" },
];

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-body-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-3 text-body-sm text-ink-on-navy">
        {links.map((l) => {
          const external = /^https?:\/\//.test(l.href);
          return (
            <li key={l.href + l.label}>
              {external ? (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ) : (
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-navy-line bg-navy text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo tone="light" />
          <div className="mt-5 flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.14]"
              >
                <SocialIcon d={s.d} />
              </a>
            ))}
          </div>
          <p className="mt-5 max-w-xs text-body-sm text-ink-on-navy">
            {site.legalName}
            <br />
            {site.address}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-3 inline-flex items-center gap-2 text-body-sm text-ink-on-navy transition-colors hover:text-white"
          >
            <Mail className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            {site.email}
          </a>
        </div>

        <FooterCol title="Layanan" links={layananLinks} />
        <FooterCol title="Lainnya" links={lainnyaLinks} />

        <div>
          <div className="inline-flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.06] p-4">
            <MapPin className="mt-0.5 size-5 shrink-0 text-brand-100" strokeWidth={1.75} aria-hidden />
            <div>
              <p className="text-caption font-semibold uppercase tracking-wide text-brand-100">
                Kotak Saran
              </p>
              <p className="text-body-sm font-semibold text-white">{site.legalName}</p>
            </div>
          </div>
          <div className="mt-4">
            <PlayBadge location="footer" />
          </div>
        </div>
      </Container>

      <div className="border-t border-navy-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-caption text-ink-on-navy sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-5">
            <Link href="#" className="transition-colors hover:text-white">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="transition-colors hover:text-white">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/ui-kit" className="transition-colors hover:text-white">
              UI Kit
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
