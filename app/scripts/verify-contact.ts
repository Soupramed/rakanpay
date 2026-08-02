/**
 * Uji form kontak end-to-end (security.md — "Kontrol lintas-topik untuk form kontak").
 *
 * Menembak endpoint /api/kontak yang BENAR-BENAR jalan, lalu memeriksa inbox di
 * Supabase lewat service-role. Dua langkah itu wajib digabung: endpoint sengaja
 * membalas 200 OK untuk bot (silent-ok, agar spammer tak belajar apa yang
 * terdeteksi) — jadi respons HTTP saja TIDAK membuktikan bot ditolak. Satu-satunya
 * bukti adalah barisnya tidak muncul di DB.
 *
 *   npx tsx scripts/verify-contact.ts                  → server di localhost:3000
 *   BASE_URL=http://localhost:3210 npx tsx scripts/verify-contact.ts
 *
 * Baris uji dibersihkan otomatis di akhir (semua nama berawalan UJI-).
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split("\n")) {
  const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
  if (m) process.env[m[1]] ??= m[2].split(" #")[0].trim();
}

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const ENDPOINT = `${BASE}/api/kontak`;

/** Penanda baris uji — dipakai untuk cek inbox & pembersihan. */
const TAG = `UJI-${Date.now()}`;

const admin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

let failed = 0;
const pass = (name: string, detail = "") =>
  console.log(`  \x1b[32mLULUS\x1b[0m  ${name}${detail ? ` — ${detail}` : ""}`);
const fail = (name: string, detail: string) => {
  failed++;
  console.log(`  \x1b[31mGAGAL\x1b[0m  ${name} — ${detail}`);
};

type Payload = Record<string, unknown>;

/** Payload sah; `over` menimpa field tertentu untuk tiap kasus uji. */
const valid = (over: Payload = {}): Payload => ({
  nama: `${TAG} Manusia`,
  whatsapp: "6281234567890",
  email: "uji@example.com",
  pesan: "Halo, saya ingin mendaftar sebagai agen RakanPay. Mohon informasinya.",
  elapsedMs: 9000, // di atas ambang 1500ms
  ...over,
});

async function post(body: Payload): Promise<{ status: number; json: { ok?: boolean; error?: string } }> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json };
}

/** Berapa baris ber-TAG yang benar-benar masuk DB (sumber kebenaran). */
async function rowsInInbox(): Promise<string[]> {
  const { data } = await admin
    .from("contact_messages")
    .select("name")
    .like("name", `${TAG}%`);
  return (data ?? []).map((r) => r.name as string);
}

async function main() {
  console.log(`\nUji form kontak → ${ENDPOINT}\n`);

  console.log("A. Validasi server (Zod) — input buruk ditolak 400");
  const bad: [string, Payload][] = [
    ["nama terlalu pendek", valid({ nama: "a" })],
    ["whatsapp tidak valid", valid({ whatsapp: "123" })],
    ["email format salah", valid({ email: "bukan-email" })],
    ["pesan terlalu singkat", valid({ pesan: "hai" })],
    ["pesan melebihi 2000 char", valid({ pesan: "x".repeat(2001) })],
  ];
  for (const [name, body] of bad) {
    const { status, json } = await post(body);
    if (status === 400) pass(name, `400 "${json.error}"`);
    else fail(name, `harusnya 400, dapat ${status}`);
  }

  console.log("\nB. Anti-bot — dibalas 200 (silent-ok) TAPI tidak boleh tersimpan");
  const honeypot = await post(valid({ nama: `${TAG} BOT-HONEYPOT`, perusahaan: "PT Spam" }));
  pass("honeypot terisi", `dibalas ${honeypot.status} (menyamar sukses)`);
  const tooFast = await post(valid({ nama: `${TAG} BOT-CEPAT`, elapsedMs: 300 }));
  pass("submit < 1.5 dtk", `dibalas ${tooFast.status} (menyamar sukses)`);

  console.log("\nC. Submit sah tersimpan");
  const good = await post(valid());
  if (good.status === 200 && good.json.ok) pass("submit valid", "200 ok");
  else fail("submit valid", `status ${good.status} — ${good.json.error}`);

  console.log("\nD. Rate limit (maks 5/menit per IP)");
  // Submit sah di atas sudah memakai 1 jatah. Tembak 6 lagi → sisa jatah habis.
  const statuses: number[] = [];
  for (let i = 0; i < 6; i++) {
    const r = await post(valid({ nama: `${TAG} RATELIMIT ${i}` }));
    statuses.push(r.status);
  }
  const blocked = statuses.filter((s) => s === 429).length;
  if (blocked > 0) pass("permintaan berlebih diblokir", `pola: ${statuses.join(",")} → ${blocked}× 429`);
  else fail("permintaan berlebih diblokir", `tak ada 429. pola: ${statuses.join(",")}`);

  console.log("\nE. Bukti di DB — bot TIDAK tersimpan, manusia tersimpan");
  const rows = await rowsInInbox();
  const bots = rows.filter((n) => n.includes("BOT-"));
  if (bots.length === 0) pass("tak ada baris bot di inbox", `${rows.length} baris uji, 0 bot`);
  else fail("tak ada baris bot di inbox", `${bots.length} submit bot IKUT TERSIMPAN: ${bots.join(", ")}`);

  const humans = rows.filter((n) => n.includes("Manusia"));
  if (humans.length > 0) pass("submit manusia tersimpan (kontrol negatif)", `${humans.length} baris`);
  else fail("submit manusia tersimpan (kontrol negatif)", "0 baris — insert gagal?");

  // --- Bersihkan semua baris uji -----------------------------------------
  const { data: gone } = await admin
    .from("contact_messages")
    .delete()
    .like("name", `${TAG}%`)
    .select();
  console.log(`\nDibersihkan: ${gone?.length ?? 0} baris uji.`);

  console.log(
    failed === 0
      ? "\n\x1b[32m✓ Semua kontrol form kontak lulus.\x1b[0m\n"
      : `\n\x1b[31m✗ ${failed} kontrol gagal.\x1b[0m\n`,
  );
  process.exit(failed === 0 ? 0 : 1);
}

main();
