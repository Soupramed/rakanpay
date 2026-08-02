import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators/contact";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { sendContactNotification } from "@/lib/email";
import { hasServiceRole } from "@/lib/supabase/config";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/** Sukses "diam-diam" untuk bot — jangan beri sinyal apa yang terdeteksi. */
const silentOk = () => NextResponse.json({ ok: true });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json({ ok: false, error: first?.message ?? "Data tidak valid." }, { status: 400 });
  }
  const data = parsed.data;

  const ip = clientIp(req.headers);

  // Anti-spam: honeypot terisi, atau form diisi terlalu cepat (< 1.5 dtk).
  if (data.perusahaan && data.perusahaan.trim()) {
    console.warn(`[kontak] honeypot terpicu ip=${ip}`);
    return silentOk();
  }
  if (typeof data.elapsedMs === "number" && data.elapsedMs < 1500) {
    console.warn(`[kontak] submit terlalu cepat ip=${ip} elapsed=${data.elapsedMs}ms`);
    return silentOk();
  }

  // Rate limit per IP.
  const limited = rateLimit(`kontak:${ip}`, 5, 60_000);
  if (!limited.ok) {
    console.warn(`[kontak] rate limit ip=${ip}`);
    return NextResponse.json(
      { ok: false, error: "Terlalu banyak percobaan. Coba lagi sebentar lagi." },
      { status: 429 },
    );
  }

  const email = data.email && data.email.trim() ? data.email.trim() : null;

  // Simpan ke DB via service-role (melewati RLS, terkontrol di server).
  if (hasServiceRole()) {
    try {
      const admin = createAdminClient();
      const { error } = await admin.from("contact_messages").insert({
        name: data.nama,
        whatsapp: data.whatsapp,
        email,
        message: data.pesan,
        status: "new",
        ip,
        user_agent: req.headers.get("user-agent"),
      });
      if (error) {
        // Detail hanya ke log server (A05: jangan bocorkan error rinci ke publik).
        console.error("[kontak] insert gagal", error.message);
        return NextResponse.json(
          { ok: false, error: "Gagal menyimpan pesan. Coba lagi." },
          { status: 500 },
        );
      }
      console.info(`[kontak] pesan tersimpan ip=${ip}`);
    } catch (err) {
      console.error("[kontak] service-role tidak tersedia", err);
      return NextResponse.json(
        { ok: false, error: "Layanan sedang tidak tersedia. Coba lagi." },
        { status: 500 },
      );
    }
  }

  await sendContactNotification({
    nama: data.nama,
    whatsapp: data.whatsapp,
    email: email ?? undefined,
    pesan: data.pesan,
  });

  return NextResponse.json({ ok: true });
}
