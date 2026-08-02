import Link from "next/link";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function AdminPageHead({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-h2 text-ink">{title}</h1>
        {description ? <p className="mt-1.5 max-w-2xl text-body-sm text-ink-muted">{description}</p> : null}
      </div>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className={buttonClass({ size: "sm" })}>
          <Plus className="size-4" strokeWidth={2} aria-hidden />
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

type Tone = "published" | "draft" | "active" | "inactive" | "expired" | "new" | "read" | "done";

const toneClass: Record<Tone, string> = {
  published: "bg-verified-50 text-[color:var(--color-verified-strong)]",
  active: "bg-verified-50 text-[color:var(--color-verified-strong)]",
  new: "bg-brand-50 text-brand-strong",
  read: "bg-surface-2 text-ink-muted ring-1 ring-inset ring-line",
  done: "bg-verified-50 text-[color:var(--color-verified-strong)]",
  draft: "bg-surface-2 text-ink-muted ring-1 ring-inset ring-line",
  inactive: "bg-surface-2 text-ink-muted ring-1 ring-inset ring-line",
  expired: "bg-danger/10 text-danger",
};

export function StatusPill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-caption font-semibold", toneClass[tone])}>
      {children}
    </span>
  );
}

export function EmptyRow({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-surface px-6 py-12 text-center text-body-sm text-ink-muted">
      {children}
    </div>
  );
}
