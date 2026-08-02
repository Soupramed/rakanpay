import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { getNews } from "@/lib/queries/news";
import { site } from "@/lib/site";

export const alt = "Berita RakanPay";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** OG per-artikel: judul berita jadi kartu bagikan (WhatsApp/Telegram/X). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getNews(slug);

  return renderOgImage({
    eyebrow: item?.category ?? "Berita",
    title: item?.title ?? `Berita ${site.name}`,
    footer: item?.author ?? site.legalName,
  });
}
