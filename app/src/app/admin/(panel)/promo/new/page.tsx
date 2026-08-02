import type { Metadata } from "next";
import { PromoForm } from "@/components/admin/PromoForm";
import { AdminPageHead } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Promo baru" };

export default function NewPromoPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Promo baru" />
      <PromoForm />
    </div>
  );
}
