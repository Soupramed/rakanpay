import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminPageHead } from "@/components/admin/ui";
import { adminGetProduct } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Edit produk" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await adminGetProduct(id);
  if (!row) notFound();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Edit produk" description={row.title} />
      <ProductForm initial={row} />
    </div>
  );
}
