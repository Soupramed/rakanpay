import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsForm } from "@/components/admin/NewsForm";
import { AdminPageHead } from "@/components/admin/ui";
import { adminGetNews } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Edit berita" };

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await adminGetNews(id);
  if (!row) notFound();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Edit berita" description={row.title} />
      <NewsForm initial={row} />
    </div>
  );
}
