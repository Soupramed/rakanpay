import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo-mark.webp"
      alt=""
      width={193}
      height={154}
      className={cn("size-9 shrink-0 object-contain", className)}
    />
  );
}

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 rounded-lg", className)}
      aria-label="RakanPay — Beranda"
    >
      <LogoMark />
      <span className="font-display text-[1.35rem] font-semibold tracking-[-0.02em]">
        <span className={tone === "light" ? "text-white" : "text-ink"}>Rakan</span>
        <span className={tone === "light" ? "text-brand-100" : "text-brand"}>Pay</span>
      </span>
    </Link>
  );
}
