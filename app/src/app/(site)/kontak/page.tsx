import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactForm } from "@/components/site/ContactForm";
import { site } from "@/lib/site";
import { waLink } from "@/lib/utils";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi tim RakanPay lewat WhatsApp, email, atau kirim pesan langsung. Kami siap membantu calon agen dan mitra.",
  alternates: { canonical: "/kontak" },
  openGraph: pageOpenGraph("/kontak"),
};

export default function KontakPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
        title="Hubungi kami"
        description="Punya pertanyaan soal jadi agen, layanan, atau kerja sama? Kirim pesan lewat formulir, atau langsung sapa tim CS kami."
      />

      <section className="py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kanal langsung */}
          <div className="lg:col-span-5">
            <h2 className="text-h2 text-ink">Kanal langsung</h2>
            <p className="mt-2 text-body text-ink-muted">Cara tercepat untuk terhubung dengan kami.</p>

            <div className="mt-6 rounded-card border border-line bg-surface p-2 shadow-[var(--shadow-card)]">
              <a
                href={waLink(site.whatsapp, "Halo RakanPay, saya ingin bertanya.")}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="click_cs"
                data-ga-location="kontak"
                data-ga-channel="whatsapp"
                className="flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-surface-2"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-verified-50 text-[color:var(--color-verified-strong)]">
                  <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-body-sm font-semibold text-ink">WhatsApp CS</span>
                  <span className="tnum block text-body-sm text-ink-muted">{site.whatsappDisplay}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-surface-2"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Mail className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-body-sm font-semibold text-ink">Email</span>
                  <span className="block truncate text-body-sm text-ink-muted">{site.email}</span>
                </span>
              </a>
              {site.telegram ? (
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="click_cs"
                  data-ga-location="kontak"
                  data-ga-channel="telegram"
                  className="flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-surface-2"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Send className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-body-sm font-semibold text-ink">Telegram CS</span>
                    <span className="block text-body-sm text-ink-muted">Chat via Telegram</span>
                  </span>
                </a>
              ) : null}
            </div>

            {/* Alamat */}
            <div className="mt-5 rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-ink">
                <MapPin className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                <h3 className="text-body-sm font-semibold">Alamat</h3>
              </div>
              <p className="mt-2 text-body-sm text-ink-muted">
                {site.legalName} · {site.address}
              </p>
            </div>

            {/* Jam operasional */}
            <div className="mt-5 rounded-card border border-line bg-surface p-5 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-ink">
                <Clock className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                <h3 className="text-body-sm font-semibold">Jam layanan</h3>
              </div>
              <p className="mt-2 text-body-sm text-ink-muted">
                Transaksi di aplikasi berjalan 24 jam setiap hari. Dukungan CS aktif dan biasanya
                membalas dalam beberapa menit di jam kerja.
              </p>
            </div>
          </div>

          {/* Formulir */}
          <div className="lg:col-span-7">
            <h2 className="text-h2 text-ink">Kirim pesan</h2>
            <p className="mt-2 text-body text-ink-muted">
              Isi formulir di bawah, tim kami akan menghubungi Anda kembali.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Container>

        {/* Peta (titik lokasi resmi menyusul konfirmasi klien) */}
        <Container className="mt-10 md:mt-14">
          <div className="overflow-hidden rounded-card border border-line bg-surface-2">
            <div
              className="relative grid h-64 place-items-center md:h-80"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            >
              <div className="flex flex-col items-center gap-3 px-6 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-brand text-white shadow-[var(--shadow-btn-brand)]">
                  <MapPin className="size-5" strokeWidth={2} aria-hidden />
                </span>
                <p className="text-body-sm font-medium text-ink-muted">
                  {site.legalName} · {site.address}
                  <br />
                  Titik peta akan ditampilkan di sini setelah dikonfirmasi.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
