import "server-only";
import { site, socialProof as defaultSocialProof } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import type { SocialProof } from "@/types/db";

export type SiteSettings = {
  playStoreUrl: string;
  whatsapp: string;
  whatsappDisplay: string;
  telegram: string;
  email: string;
  address: string;
  mapLat: number | null;
  mapLng: number | null;
  aboutContent: string;
  socialProof: SocialProof;
};

function defaults(): SiteSettings {
  return {
    playStoreUrl: site.playStoreUrl,
    whatsapp: site.whatsapp,
    whatsappDisplay: site.whatsappDisplay,
    telegram: site.telegram,
    email: site.email,
    address: site.address,
    mapLat: null,
    mapLng: null,
    aboutContent: "",
    socialProof: { ...defaultSocialProof },
  };
}

/** Pengaturan situs: default statis di-override oleh baris DB (bila terisi). */
export async function getSettings(): Promise<SiteSettings> {
  const base = defaults();
  if (!isSupabaseConfigured()) return base;
  const supabase = createPublicClient();
  const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (!data) return base;
  const pick = (v: string | null | undefined, fallback: string) =>
    v && v.trim() ? v : fallback;
  return {
    playStoreUrl: pick(data.play_store_url, base.playStoreUrl),
    whatsapp: pick(data.whatsapp, base.whatsapp),
    whatsappDisplay: pick(data.whatsapp_display, base.whatsappDisplay),
    telegram: pick(data.telegram, base.telegram),
    email: pick(data.email, base.email),
    address: pick(data.address, base.address),
    mapLat: data.map_lat ?? null,
    mapLng: data.map_lng ?? null,
    aboutContent: data.about_content ?? "",
    socialProof:
      data.social_proof && Object.keys(data.social_proof).length
        ? (data.social_proof as SocialProof)
        : base.socialProof,
  };
}
