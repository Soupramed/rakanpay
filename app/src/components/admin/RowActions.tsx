"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Eye, Pencil, Power, Trash2 } from "lucide-react";
import type { ActionResult } from "@/actions/guard";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  editHref: string;
  previewHref?: string;
  /** Status toggle saat ini (published/aktif). Undefined = tanpa toggle. */
  active?: boolean;
  toggleAction?: (id: string, next: boolean) => Promise<ActionResult>;
  toggleLabels?: { on: string; off: string };
  deleteAction: (id: string) => Promise<ActionResult>;
  deleteConfirm?: string;
};

const iconBtn =
  "inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-2.5 py-1.5 text-caption font-medium text-ink-muted transition-colors hover:text-ink disabled:opacity-50";

export function RowActions({
  id,
  editHref,
  previewHref,
  active,
  toggleAction,
  toggleLabels = { on: "Publikasikan", off: "Jadikan draft" },
  deleteAction,
  deleteConfirm = "Hapus item ini? Tindakan ini memindahkannya ke sampah.",
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(fn: () => Promise<ActionResult>) {
    setError(null);
    startTransition(async () => {
      const res = await fn();
      if (!res.ok) setError(res.error);
      else router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {error ? <span className="text-caption font-medium text-danger">{error}</span> : null}
      {previewHref ? (
        <Link href={previewHref} target="_blank" className={iconBtn}>
          <Eye className="size-3.5" strokeWidth={1.75} aria-hidden />
          Pratinjau
        </Link>
      ) : null}
      <Link href={editHref} className={iconBtn}>
        <Pencil className="size-3.5" strokeWidth={1.75} aria-hidden />
        Edit
      </Link>
      {toggleAction && typeof active === "boolean" ? (
        <button
          type="button"
          disabled={pending}
          onClick={() => run(() => toggleAction(id, !active))}
          className={cn(iconBtn, active ? "" : "text-brand hover:text-brand-strong")}
        >
          <Power className="size-3.5" strokeWidth={1.75} aria-hidden />
          {active ? toggleLabels.off : toggleLabels.on}
        </button>
      ) : null}
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (confirm(deleteConfirm)) run(() => deleteAction(id));
        }}
        className={cn(iconBtn, "hover:border-danger/40 hover:text-danger")}
      >
        <Trash2 className="size-3.5" strokeWidth={1.75} aria-hidden />
        Hapus
      </button>
    </div>
  );
}
