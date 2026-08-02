import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";
import type { Database } from "@/types/db";

/**
 * Supabase client untuk Server Components / Server Actions / Route Handlers.
 * Membaca & menyegarkan sesi lewat cookie. Panggil hanya bila
 * isSupabaseConfigured() === true.
 */
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Dipanggil dari Server Component tanpa akses tulis cookie — diabaikan;
          // proxy yang menyegarkan sesi.
        }
      },
    },
  });
}
