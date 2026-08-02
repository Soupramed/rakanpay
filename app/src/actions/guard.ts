import "server-only";
import type { PostgrestError } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

/** Pastikan ada sesi admin. Lempar bila tidak (defense-in-depth di atas RLS). */
export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return { supabase, user };
}

/** Pesan error DB yang ramah untuk admin. */
export function humanizeDbError(error: PostgrestError): string {
  if (error.code === "23505") return "Slug sudah dipakai. Pilih slug lain.";
  return "Gagal menyimpan. Coba lagi.";
}
