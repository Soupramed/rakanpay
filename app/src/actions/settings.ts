"use server";

import { revalidatePath } from "next/cache";
import { settingsSchema, type SettingsInput } from "@/lib/validators/content";
import { requireUser, type ActionResult } from "./guard";

export async function updateSettings(input: SettingsInput): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  const d = parsed.data;
  const { error } = await supabase.from("site_settings").upsert({
    id: 1,
    play_store_url: d.play_store_url,
    whatsapp: d.whatsapp,
    whatsapp_display: d.whatsapp_display,
    telegram: d.telegram,
    email: d.email,
    address: d.address,
    map_lat: d.map_lat ?? null,
    map_lng: d.map_lng ?? null,
    about_content: d.about_content,
    social_proof: d.social_proof,
  });
  if (error) return { ok: false, error: "Gagal menyimpan pengaturan." };
  revalidatePath("/");
  revalidatePath("/tentang-kami");
  revalidatePath("/kontak");
  return { ok: true };
}
