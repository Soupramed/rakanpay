import type { ReactNode } from "react";

/** State kosong yang mengundang aksi (bukan sekadar "tidak ada data"). */
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-md rounded-card border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-surface-2 text-ink-muted ring-1 ring-inset ring-line">
        {icon}
      </span>
      <h3 className="mt-5 text-h3 text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-pretty text-body-sm text-ink-muted">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
