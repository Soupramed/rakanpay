import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminPageHead } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Produk baru" };

export default function NewProductPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Produk baru" />
      <ProductForm />
    </div>
  );
}
