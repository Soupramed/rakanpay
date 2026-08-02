import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** OG default seluruh situs (dipakai halaman yang tak punya gambar sendiri). */
export default function Image() {
  return renderOgImage({
    eyebrow: "Agen Pulsa & PPOB",
    title: "Bisnis pulsa yang berjalan mulus.",
  });
}
