"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Mail, MessageCircle, Trash2 } from "lucide-react";
import { deleteContact, updateContactStatus } from "@/actions/contact";
import type { ContactRow, ContactStatus } from "@/types/db";
import { controlBase } from "@/components/ui/Input";
import { StatusPill } from "./ui";
import { formatTanggal, waLink } from "@/lib/utils";

const STATUS_LABEL: Record<ContactStatus, string> = { new: "Baru", read: "Dibaca", done: "Selesai" };

const iconBtn =
  "inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-2.5 py-1.5 text-caption font-medium text-ink-muted transition-colors hover:text-ink disabled:opacity-50";

export function ContactItem({ row }: { row: ContactRow }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function setStatus(status: ContactStatus) {
    setError(null);
    startTransition(async () => {
      const res = await updateContactStatus(row.id, status);
      if (!res.ok) setError(res.error);
      else router.refresh();
    });
  }
  function remove() {
    if (!confirm("Hapus pesan ini secara permanen?")) return;
    setError(null);
    startTransition(async () => {
      const res = await deleteContact(row.id);
      if (!res.ok) setError(res.error);
      else router.refresh();
    });
  }

  return (
    <li className="rounded-card border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-body font-semibold text-ink">{row.name}</p>
            <StatusPill tone={row.status}>{STATUS_LABEL[row.status]}</StatusPill>
          </div>
          <p className="mt-0.5 text-caption text-ink-muted">{formatTanggal(row.created_at.slice(0, 10))}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={waLink(row.whatsapp)} target="_blank" rel="noopener noreferrer" className={iconBtn}>
            <MessageCircle className="size-3.5" strokeWidth={1.75} aria-hidden />
            WhatsApp
          </a>
          {row.email ? (
            <a href={`mailto:${row.email}`} className={iconBtn}>
              <Mail className="size-3.5" strokeWidth={1.75} aria-hidden />
              Email
            </a>
          ) : null}
        </div>
      </div>

      <p className="mt-3 whitespace-pre-wrap text-body-sm text-ink">{row.message}</p>
      <p className="mt-2 text-caption text-ink-muted">
        WA: {row.whatsapp}
        {row.email ? ` · ${row.email}` : ""}
      </p>

      {error ? <p className="mt-3 text-caption font-medium text-danger">{error}</p> : null}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <select
          value={row.status}
          disabled={pending}
          onChange={(e) => setStatus(e.target.value as ContactStatus)}
          className={`${controlBase} h-9 w-auto`}
        >
          <option value="new">Baru</option>
          <option value="read">Dibaca</option>
          <option value="done">Selesai</option>
        </select>
        <button type="button" disabled={pending} onClick={remove} className={`${iconBtn} hover:border-danger/40 hover:text-danger`}>
          <Trash2 className="size-3.5" strokeWidth={1.75} aria-hidden />
          Hapus
        </button>
      </div>
    </li>
  );
}
