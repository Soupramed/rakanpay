import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { getPromo } from "@/lib/queries/promos";
import { site } from "@/lib/site";

export const alt = "Promo RakanPay";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** OG per-promo — promo paling sering dibagikan ke grup WhatsApp agen. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const promo = await getPromo(slug);

  return renderOgImage({
    eyebrow: promo?.tag || "Promo",
    title: promo?.title ?? `Promo ${site.name}`,
  });
}
