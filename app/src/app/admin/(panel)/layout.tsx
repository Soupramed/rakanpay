import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

/** Panel admin tak boleh masuk indeks (pelengkap robots.txt, bukan pengganti). */
export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Identitas sudah diverifikasi proxy (supabase.auth.getUser()) dan diteruskan
 * lewat header request. Layout sengaja TIDAK memanggil getUser() lagi: itu HTTP
 * call ke Supabase Auth, dan ia menahan seluruh shell sehingga skeleton
 * loading.tsx tak bisa dikirim lebih dulu. Proxy selalu menimpa header ini
 * (lihat proxy.ts), jadi klien tidak bisa memalsukannya.
 */
export default async function PanelLayout({ children }: { children: ReactNode }) {
  const h = await headers();
  if (!h.get("x-admin-id")) redirect("/admin/login");
  return <AdminShell email={h.get("x-admin-email") ?? ""}>{children}</AdminShell>;
}
