import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<"div"> & { interactive?: boolean };

export function Card({ interactive = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface shadow-[var(--shadow-card)]",
        interactive &&
          "transition-[transform,box-shadow] duration-[260ms] [transition-timing-function:var(--ease-out-quint)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
