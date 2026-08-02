import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * On-demand revalidate untuk webhook (mis. Supabase Database Webhook).
 * Dilindungi REVALIDATE_SECRET (header x-revalidate-secret atau ?secret=).
 */
export async function POST(req: Request) {
  const secret =
    req.headers.get("x-revalidate-secret") ?? new URL(req.url).searchParams.get("secret");
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || secret !== expected) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { path?: string };
  const path = typeof body.path === "string" && body.path.startsWith("/") ? body.path : "/";
  revalidatePath(path);
  return NextResponse.json({ ok: true, revalidated: path });
}
