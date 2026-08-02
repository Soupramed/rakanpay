"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export type AuthState = { error: string } | null;

/** Maks 5 percobaan gagal / 15 menit / IP (security.md A07 — anti brute force). */
const LOGIN_LIMIT = 5;
const LOGIN_WINDOW_MS = 15 * 60_000;

/** Login admin. Pesan generik (anti-enumerasi). */
export async function signInAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local.",
    };
  }
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (!email || !password) return { error: "Email dan password wajib diisi." };

  const ip = clientIp(await headers());
  const gate = rateLimit(`login:${ip}`, LOGIN_LIMIT, LOGIN_WINDOW_MS);
  if (!gate.ok) {
    // Tidak membocorkan apakah email/password-nya benar.
    console.warn(`[auth] login rate-limited ip=${ip}`);
    return { error: "Terlalu banyak percobaan masuk. Coba lagi dalam 15 menit." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    // Audit trail (A09) — tanpa password/token, tanpa PII berlebih.
    console.warn(`[auth] login gagal ip=${ip} sisa_percobaan=${gate.remaining}`);
    return { error: "Email atau password salah." };
  }

  console.info(`[auth] login sukses ip=${ip}`);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
