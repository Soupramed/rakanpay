import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PromoForm } from "@/components/admin/PromoForm";
import { AdminPageHead } from "@/components/admin/ui";
import { adminGetPromo } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Edit promo" };

export default async function EditPromoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await adminGetPromo(id);
  if (!row) notFound();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Edit promo" description={row.title} />
      <PromoForm initial={row} />
    </div>
  );
}
