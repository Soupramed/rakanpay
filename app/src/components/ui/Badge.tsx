import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "verified" | "active" | "ended" | "neutral" | "brand" | "category";

const styles: Record<Variant, string> = {
  verified: "bg-verified-50 text-[color:var(--color-verified-strong)] ring-1 ring-inset ring-verified/25",
  // text-brand (#1b63ff) di atas brand-50 hanya 4,41:1 — di bawah WCAG AA (4,5:1)
  // untuk teks. brand-strong menaikkannya jauh di atas ambang. (Ikon di atas
  // brand-50 tetap boleh text-brand: konten non-teks, ambangnya 3:1.)
  active: "bg-brand-50 text-brand-strong ring-1 ring-inset ring-brand/15",
  ended: "bg-surface-2 text-ink-muted ring-1 ring-inset ring-line",
  neutral: "bg-surface-2 text-ink-muted ring-1 ring-inset ring-line",
  brand: "bg-brand text-white",
  category: "bg-surface text-ink-muted ring-1 ring-inset ring-line",
};

export function Badge({
  variant = "neutral",
  icon,
  children,
  className,
}: {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-medium leading-none",
        styles[variant],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
