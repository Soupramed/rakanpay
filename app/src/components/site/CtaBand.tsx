import { Play, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { storeUrl } from "@/lib/analytics";
import { waLink } from "@/lib/utils";

/** Band CTA navy (dipakai di akhir halaman publik). Restraint: 1× per halaman. */
export function CtaBand({
  title = "Siap menambah layanan konter Anda?",
  subtitle = "Unduh RakanPay, isi deposit, dan layani pelanggan pertama Anda dalam hitungan menit. Gratis, tanpa biaya pendaftaran.",
  waText = "Halo RakanPay, saya ingin bertanya soal aplikasi.",
}: {
  title?: string;
  subtitle?: string;
  waText?: string;
}) {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-navy px-6 py-14 text-center md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: "radial-gradient(52% 62% at 50% 0%, rgba(27,99,255,0.36), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-h1 text-white">{title}</h2>
            <p className="mt-4 text-pretty text-body text-ink-on-navy">{subtitle}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={storeUrl(site.playStoreUrl, "cta_band")}
                size="lg"
                data-ga-event="click_download"
                data-ga-location="cta_band"
                leftIcon={<Play className="size-[1.1rem] fill-current" strokeWidth={0} aria-hidden />}
              >
                Unduh di Google Play
              </ButtonLink>
              <ButtonLink
                href={waLink(site.whatsapp, waText)}
                size="lg"
                variant="inverse"
                data-ga-event="click_cs"
                data-ga-location="cta_band"
                data-ga-channel="whatsapp"
                leftIcon={<MessageCircle className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />}
              >
                Chat CS di WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
