import type { Metadata } from "next";
import { LogoMark } from "@/components/ui/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <div className="grid min-h-screen place-items-center bg-surface-2 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <LogoMark className="size-11" />
          <h1 className="mt-4 text-h2 text-ink">Panel Admin RakanPay</h1>
          <p className="mt-1.5 text-body-sm text-ink-muted">Masuk untuk mengelola konten situs.</p>
        </div>

        <div className="mt-8 rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
          {configured ? (
            <LoginForm next={next && next.startsWith("/admin") ? next : "/admin"} />
          ) : (
            <div className="text-body-sm text-ink-muted">
              <p className="font-medium text-ink">Supabase belum dikonfigurasi.</p>
              <p className="mt-2">
                Isi <code className="rounded bg-surface-2 px-1">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                <code className="rounded bg-surface-2 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di{" "}
                <code className="rounded bg-surface-2 px-1">.env.local</code>, lalu buat satu akun admin di
                dashboard Supabase (registrasi publik dimatikan). Lihat{" "}
                <code className="rounded bg-surface-2 px-1">.env.example</code>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
