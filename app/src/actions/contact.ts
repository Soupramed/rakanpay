"use server";

import { revalidatePath } from "next/cache";
import { requireUser, humanizeDbError, type ActionResult } from "./guard";
import type { ContactStatus } from "@/types/db";

export async function updateContactStatus(id: string, status: ContactStatus): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("contact_messages").update({ status }).eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePath("/admin/kontak");
  revalidatePath("/admin");
  return { ok: true, id };
}

export async function deleteContact(id: string): Promise<ActionResult> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) return { ok: false, error: humanizeDbError(error) };
  revalidatePath("/admin/kontak");
  revalidatePath("/admin");
  return { ok: true, id };
}
