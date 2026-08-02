"use client";

import { cn } from "@/lib/utils";

/** Segmented filter chips (satu pilihan aktif). */
export function FilterChips({
  options,
  value,
  onChange,
  counts,
  label = "Filter",
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  counts?: Record<string, number>;
  label?: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-body-sm font-medium",
              "transition-[background-color,border-color,color,transform] duration-[180ms] [transition-timing-function:var(--ease-out-quint)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              active
                ? "border-brand bg-brand text-white shadow-[var(--shadow-btn-brand)]"
                : "border-line bg-surface text-ink-muted hover:border-brand/40 hover:text-ink",
            )}
          >
            {opt}
            {counts && (
              <span className={cn("tnum text-caption", active ? "text-white/75" : "text-ink-muted/65")}>
                {counts[opt] ?? 0}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
