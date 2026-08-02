import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const controlBase =
  "w-full rounded-btn border border-line bg-surface px-3.5 text-body text-ink placeholder:text-ink-muted/70 " +
  "transition-[border-color,box-shadow] duration-[180ms] focus:border-brand focus:outline-none focus:ring-2 " +
  "focus:ring-brand/25 disabled:opacity-60 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-2 " +
  "aria-[invalid=true]:ring-danger/20";

export function Input({ className, ...rest }: ComponentPropsWithoutRef<"input">) {
  return <input className={cn(controlBase, "h-11", className)} {...rest} />;
}

export function Textarea({ className, ...rest }: ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={cn(controlBase, "min-h-32 resize-y py-3", className)} {...rest} />;
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-body-sm font-medium text-ink">
        {label}
        {required && (
          <span className="text-brand" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-caption font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="text-caption text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
