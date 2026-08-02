import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { AdminPageHead } from "@/components/admin/ui";
import { getSettings } from "@/lib/queries/settings";

export const metadata: Metadata = { title: "Pengaturan" };

export default async function PengaturanPage() {
  const s = await getSettings();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead
        title="Pengaturan situs"
        description="Tautan, kontak, konten Tentang Kami, dan angka bukti sosial. Perubahan langsung terbit."
      />
      <SettingsForm
        initial={{
          play_store_url: s.playStoreUrl,
          whatsapp: s.whatsapp,
          whatsapp_display: s.whatsappDisplay,
          telegram: s.telegram,
          email: s.email,
          address: s.address,
          map_lat: s.mapLat,
          map_lng: s.mapLng,
          about_content: s.aboutContent,
          social_proof: s.socialProof,
        }}
      />
    </div>
  );
}
