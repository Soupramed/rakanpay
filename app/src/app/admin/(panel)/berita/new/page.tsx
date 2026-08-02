import type { Metadata } from "next";
import { NewsForm } from "@/components/admin/NewsForm";
import { AdminPageHead } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Berita baru" };

export default function NewNewsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Berita baru" />
      <NewsForm />
    </div>
  );
}
