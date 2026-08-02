import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./config";
import type { Database } from "@/types/db";

/**
 * Client service-role — MELEWATI RLS. HANYA di server (Route Handler / Server
 * Action). Dipakai untuk insert contact_messages (butuh IP/UA) & operasi admin
 * yang perlu bypass. Jangan pernah diimpor ke komponen klien.
 */
export function createAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !key) {
    throw new Error("Service role Supabase belum dikonfigurasi.");
  }
  return createClient<Database>(SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
