import type { Metadata } from "next";
import { ContactItem } from "@/components/admin/ContactItem";
import { AdminPageHead, EmptyRow } from "@/components/admin/ui";
import { adminListContacts } from "@/lib/queries/admin";

export const metadata: Metadata = { title: "Kontak" };

export default async function KontakInboxPage() {
  const rows = await adminListContacts();
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHead title="Inbox Kontak" description="Pesan masuk dari formulir kontak publik." />
      {rows.length === 0 ? (
        <EmptyRow>Belum ada pesan masuk.</EmptyRow>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => (
            <ContactItem key={r.id} row={r} />
          ))}
        </ul>
      )}
    </div>
  );
}
