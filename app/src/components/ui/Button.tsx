import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-btn font-medium leading-none whitespace-nowrap " +
  "select-none transition-[transform,background-color,border-color,box-shadow,color] duration-[180ms] " +
  "[transition-timing-function:var(--ease-out-quint)] focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-55";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[var(--shadow-btn-brand)] hover:bg-brand-strong hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "border border-line bg-surface text-ink hover:border-brand/45 hover:bg-brand-50 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "bg-transparent text-ink hover:bg-surface-2 active:bg-surface-2",
  inverse:
    "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/40 hover:bg-white/[0.16] hover:-translate-y-0.5 active:translate-y-0",
};

const sizeClass: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.9375rem]",
  md: "h-11 px-5 text-[1rem]",
  lg: "h-[3.25rem] px-7 text-[1.0625rem]",
};

export function buttonClass(opts?: {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
}) {
  const { variant = "primary", size = "md", fullWidth, className } = opts ?? {};
  return cn(base, variantClass[variant], sizeClass[size], fullWidth && "w-full", className);
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function Button({
  variant,
  size,
  fullWidth,
  loading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={buttonClass({ variant, size, fullWidth, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Loader2 className="size-[1.15em] animate-spin" aria-hidden /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function ButtonLink({
  href,
  variant,
  size,
  fullWidth,
  leftIcon,
  rightIcon,
  className,
  children,
  target,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClass({ variant, size, fullWidth, className });
  const inner = (
    <>
      {leftIcon}
      {children}
      {rightIcon}
    </>
  );
  const isHttp = /^https?:\/\//.test(href);
  const isProtocol = /^(mailto:|tel:)/.test(href);
  if (isHttp || isProtocol) {
    return (
      <a
        href={href}
        className={classes}
        target={target ?? (isHttp ? "_blank" : undefined)}
        rel={isHttp ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}
