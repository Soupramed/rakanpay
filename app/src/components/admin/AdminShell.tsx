import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { AdminNav } from "./AdminNav";
import { signOutAction } from "@/actions/auth";

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-2">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
              Rakan<span className="text-brand">Pay</span>
            </span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-caption font-semibold text-brand-strong">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 text-body-sm text-ink-muted hover:text-ink sm:inline-flex"
            >
              <ExternalLink className="size-4" strokeWidth={1.75} aria-hidden />
              Lihat situs
            </Link>
            {email ? <span className="hidden text-body-sm text-ink-muted md:inline">{email}</span> : null}
            <form action={signOutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-3 py-1.5 text-body-sm font-medium text-ink transition-colors hover:border-danger/40 hover:text-danger"
              >
                <LogOut className="size-4" strokeWidth={1.75} aria-hidden />
                Keluar
              </button>
            </form>
          </div>
        </Container>
        <div className="border-t border-line">
          <Container>
            <AdminNav />
          </Container>
        </div>
      </header>
      <main className="py-8">
        <Container>{children}</Container>
      </main>
    </div>
  );
}
