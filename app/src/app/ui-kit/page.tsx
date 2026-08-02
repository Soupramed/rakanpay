import type { Metadata } from "next";
import { Check, Play, ArrowRight, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { ProductCard, PromoCard, NewsRow } from "@/components/site/cards";
import { LiveTransactionStream } from "@/components/site/LiveTransactionStream";
import { products, promos, news } from "@/lib/content";

export const metadata: Metadata = {
  title: "UI Kit & Design Tokens",
  robots: { index: false, follow: false },
};

const colorTokens = [
  { name: "--bg", cls: "bg-bg", hex: "#FBFCFE", label: "Latar utama", ring: true },
  { name: "--surface", cls: "bg-surface", hex: "#FFFFFF", label: "Kartu / panel", ring: true },
  { name: "--surface-2", cls: "bg-surface-2", hex: "#EEF3FB", label: "Selang-seling", ring: true },
  { name: "--brand", cls: "bg-brand", hex: "#1B63FF", label: "CTA / aksen", dark: true },
  { name: "--brand-strong", cls: "bg-brand-strong", hex: "#0E43C4", label: "Hover / pressed", dark: true },
  { name: "--ink", cls: "bg-ink", hex: "#0E1B2E", label: "Teks utama", dark: true },
  { name: "--ink-muted", cls: "bg-ink-muted", hex: "#516074", label: "Teks sekunder", dark: true },
  { name: "--navy", cls: "bg-navy", hex: "#0A1B36", label: "Section gelap", dark: true },
  { name: "--verified", cls: "bg-verified", hex: "#12B981", label: "Status berhasil", dark: true },
  { name: "--line", cls: "bg-line", hex: "#DCE5F2", label: "Hairline", ring: true },
];

const typeSamples = [
  { cls: "text-display", spec: "Display · Clash Display · clamp(2.75 → 4.5rem)", text: "Bisnis pulsa yang berjalan mulus" },
  { cls: "text-h1", spec: "H1 · clamp(2 → 3rem)", text: "Transaksi instan, deposit aman" },
  { cls: "text-h2", spec: "H2 · clamp(1.5 → 2.25rem)", text: "Kenapa memilih RakanPay" },
  { cls: "text-h3", spec: "H3 · 1.375rem", text: "Token & tagihan PLN" },
  { cls: "text-body", spec: "Body · 17px / 1.6 · Plus Jakarta Sans", text: "Isi deposit lewat transfer atau QRIS, langsung terpakai untuk semua transaksi harian konter Anda." },
  { cls: "text-body-sm", spec: "Body sm · 15px", text: "Harga agen yang benar-benar bersaing di setiap transaksi." },
  { cls: "text-caption", spec: "Caption · 13px", text: "Berlaku 1–31 Juli 2026" },
];

function KitSection({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-14">
      <div className="mb-8">
        <h2 className="text-h2 text-ink">{title}</h2>
        {desc ? <p className="mt-2 max-w-2xl text-body text-ink-muted">{desc}</p> : null}
      </div>
      {children}
    </section>
  );
}

export default function UiKitPage() {
  return (
    <>
      <Navbar />
      <main id="konten" className="pt-28 md:pt-32">
        <Container>
          <header className="pb-6">
            <span className="eyebrow text-brand">Fase 1 · M1</span>
            <h1 className="mt-2 text-h1 text-ink">UI Kit &amp; Design Tokens</h1>
            <p className="mt-3 max-w-2xl text-body text-ink-muted">
              Bahasa visual RakanPay diturunkan dari{" "}
              <span className="font-medium text-ink">desain.md</span>. Halaman ini mengunci token
              dan komponen inti sebelum seluruh halaman dibangun.
            </p>
          </header>

          <KitSection
            title="Warna"
            desc="Strategi 'Committed': biru membawa identitas, sisanya putih sejuk & disiplin. Hijau hanya untuk status berhasil — bukan hiasan."
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {colorTokens.map((c) => (
                <div key={c.name} className="flex flex-col">
                  <div
                    className={`h-20 rounded-xl ${c.cls} ${c.ring ? "ring-1 ring-inset ring-line" : ""}`}
                  />
                  <p className="mt-2.5 font-mono text-caption font-medium text-ink">{c.name}</p>
                  <p className="tnum font-mono text-caption text-ink-muted">{c.hex}</p>
                  <p className="text-caption text-ink-muted">{c.label}</p>
                </div>
              ))}
            </div>
          </KitSection>

          <KitSection
            title="Tipografi"
            desc="Clash Display untuk headline (hemat), Plus Jakarta Sans untuk teks, JetBrains Mono untuk nominal (tabular)."
          >
            <div className="flex flex-col gap-8">
              {typeSamples.map((t) => (
                <div key={t.cls} className="grid gap-2 border-b border-line pb-6 last:border-0 md:grid-cols-[13rem_1fr] md:gap-6">
                  <p className="tnum pt-1 font-mono text-caption text-ink-muted">{t.spec}</p>
                  <p className={`${t.cls} text-ink`}>{t.text}</p>
                </div>
              ))}
              <div className="grid gap-2 md:grid-cols-[13rem_1fr] md:gap-6">
                <p className="tnum pt-1 font-mono text-caption text-ink-muted">Mono · tabular figures</p>
                <p className="tnum font-mono text-h3 text-ink">Rp 5.000 · Rp 10.000 · Rp 100.000</p>
              </div>
            </div>
          </KitSection>

          <KitSection title="Tombol" desc="Radius 12px, tinggi ≥ 44px, fokus keyboard terlihat, state jelas & konsisten.">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Tombol Primer</Button>
                <Button variant="secondary">Sekunder</Button>
                <Button variant="ghost">Ghost</Button>
                <Button leftIcon={<Play className="size-[1.1rem] fill-current" strokeWidth={0} />}>
                  Dengan ikon
                </Button>
                <Button loading>Memproses</Button>
                <Button disabled>Nonaktif</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <ButtonLink href="/produk" variant="secondary" rightIcon={<ArrowRight className="size-4" strokeWidth={2} />}>
                  Sebagai tautan
                </ButtonLink>
              </div>
              <div className="flex flex-wrap items-center gap-3 rounded-card bg-navy p-5">
                <Button variant="inverse" leftIcon={<MessageCircle className="size-[1.1rem]" strokeWidth={1.75} />}>
                  Inverse (di atas navy)
                </Button>
                <span className="text-body-sm text-ink-on-navy">Untuk band CTA & footer</span>
              </div>
            </div>
          </KitSection>

          <KitSection title="Badge" desc="Warna semantik selalu ditemani label teks/ikon — tidak pernah warna saja.">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="verified" icon={<Check className="size-3.5" strokeWidth={3} />}>
                Berhasil
              </Badge>
              <Badge variant="active">Promo aktif</Badge>
              <Badge variant="ended">Berakhir</Badge>
              <Badge variant="brand">Baru</Badge>
              <Badge variant="neutral">Netral</Badge>
              <Badge variant="category">Tips Agen</Badge>
            </div>
          </KitSection>

          <KitSection title="Kartu" desc="Kartu dipakai hanya bila itu afordansi terbaik: produk, promo, dan berita.">
            <div className="grid gap-6 lg:grid-cols-3">
              <ProductCard p={products[1]} />
              <PromoCard p={promos[0]} />
              <div className="rounded-card border border-line bg-surface px-5">
                <NewsRow n={news[0]} />
                <NewsRow n={news[1]} />
              </div>
            </div>
          </KitSection>

          <KitSection title="Formulir" desc="Label terlihat, helper text, dan error di bawah field (bukan placeholder-only).">
            <form className="max-w-2xl" onSubmit={undefined}>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Nama" htmlFor="nama" hint="Nama lengkap Anda">
                  <Input id="nama" name="nama" placeholder="cth. Agus Setiawan" />
                </Field>
                <Field label="No. WhatsApp" htmlFor="wa" required hint="Aktif untuk dihubungi CS">
                  <Input id="wa" name="wa" inputMode="tel" placeholder="0812 3456 7890" />
                </Field>
                <Field label="Email" htmlFor="email" error="Masukkan alamat email yang valid, mis. nama@email.com.">
                  <Input id="email" name="email" defaultValue="agus@" aria-invalid aria-describedby="email-error" />
                </Field>
                <Field label="Layanan" htmlFor="layanan" hint="Pilih yang paling relevan">
                  <Input id="layanan" name="layanan" placeholder="Pulsa & Data" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Pesan" htmlFor="pesan" hint="Ceritakan kebutuhan Anda secara singkat">
                    <Textarea id="pesan" name="pesan" placeholder="Saya ingin tahu cara mendaftar sebagai agen…" />
                  </Field>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button type="submit">Kirim pesan</Button>
                <Button type="button" variant="secondary">
                  Batalkan
                </Button>
              </div>
            </form>
          </KitSection>

          <KitSection
            title="Signature — Live Transaction Stream"
            desc="Elemen tanda tangan: aliran transaksi berhasil yang bergerak lambat. Berhenti saat kursor/fokus, dan menjadi daftar statis pada prefers-reduced-motion."
          >
            <div className="flex justify-center py-4">
              <LiveTransactionStream />
            </div>
          </KitSection>
        </Container>
      </main>
      <Footer />
    </>
  );
}
