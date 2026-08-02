"use client";

import { useState } from "react";
import { Check, Copy, Link2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const chip =
  "inline-flex h-10 items-center gap-2 rounded-btn border border-line bg-surface px-3.5 text-body-sm font-medium text-ink " +
  "transition-[background-color,border-color,color] duration-[180ms] hover:border-brand/40 hover:bg-brand-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Tombol berbagi artikel: WhatsApp, salin tautan, + native share bila ada. */
export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard tidak tersedia — abaikan dengan tenang */
    }
  }

  function shareWhatsApp() {
    const text = `${title} — ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-body-sm font-medium text-ink-muted">Bagikan</span>
      <button type="button" onClick={shareWhatsApp} className={chip}>
        <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden />
        WhatsApp
      </button>
      <button type="button" onClick={copyLink} className={chip} aria-live="polite">
        {copied ? (
          <Check className="size-4 text-verified" strokeWidth={2.5} aria-hidden />
        ) : (
          <Link2 className="size-4" strokeWidth={1.75} aria-hidden />
        )}
        {copied ? "Tersalin" : "Salin tautan"}
      </button>
    </div>
  );
}

/** Tombol salin kode promo dengan umpan balik. */
export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* abaikan */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-2 rounded-btn border border-dashed border-brand/40 bg-brand-50 px-3 py-2 " +
          "text-body-sm font-semibold text-brand transition-colors hover:bg-brand-100 " +
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
      aria-label={copied ? "Kode tersalin" : `Salin kode ${value}`}
    >
      <span className="tnum tracking-wide">{value}</span>
      {copied ? (
        <Check className="size-4 text-verified" strokeWidth={2.5} aria-hidden />
      ) : (
        <Copy className="size-4" strokeWidth={1.75} aria-hidden />
      )}
    </button>
  );
}
