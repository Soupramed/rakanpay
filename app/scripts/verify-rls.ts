/**
 * Verifikasi RLS (security.md A01 + checklist Fase 5).
 *
 * Menyerang Supabase LANGSUNG dengan anon key — melewati UI & Route Handler —
 * persis seperti yang bisa dilakukan siapa pun yang membuka devtools, karena
 * anon key memang publik. Yang diuji: data non-published & inbox kontak TIDAK
 * boleh terbaca, dan tulis publik harus ditolak.
 *
 * Mode:
 *   npx tsx scripts/verify-rls.ts          → HANYA BACA. Tidak menyentuh data.
 *   npx tsx scripts/verify-rls.ts --seed    → menambah 1 berita draft + 1 pesan
 *                                             kontak uji lewat service-role, lalu
 *                                             MENGHAPUSNYA lagi. Uji paling kuat
 *                                             (membuktikan draft yang benar-benar
 *                                             ada tetap tak terlihat anon), tapi
 *                                             menulis ke DB — jangan di produksi
 *                                             kecuali Anda memang mau.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

// Muat .env.local tanpa dependency tambahan.
for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split("\n")) {
  const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
  if (m) process.env[m[1]] ??= m[2].split(" #")[0].trim();
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const anon = createClient(url, anonKey, { auth: { persistSession: false } });

let failed = 0;
const pass = (name: string, detail = "") =>
  console.log(`  \x1b[32mLULUS\x1b[0m  ${name}${detail ? ` — ${detail}` : ""}`);
const fail = (name: string, detail: string) => {
  failed++;
  console.log(`  \x1b[31mBOCOR\x1b[0m  ${name} — ${detail}`);
};

/** Query builder Supabase itu PromiseLike (thenable), bukan Promise penuh. */
type Result = PromiseLike<{ data: unknown[] | null; error: unknown }>;

/** Anon TIDAK boleh melihat baris apa pun yang cocok filter ini. */
async function expectNoRows(name: string, run: () => Result) {
  const { data, error } = await run();
  const err = error as { message?: string; code?: string } | null;
  if (err) return pass(name, `ditolak DB (${err.code ?? err.message})`);
  if (data && data.length > 0) return fail(name, `${data.length} baris terbaca oleh anon!`);
  pass(name, "0 baris");
}

async function main() {
  console.log(`\nRLS check → ${url}\n`);

  // --- Seed data uji lewat service-role (tidak tunduk RLS) --------------
  // Hanya bila diminta eksplisit: ini SATU-SATUNYA bagian yang menulis ke DB.
  const wantSeed = process.argv.includes("--seed");
  let seeded = false;
  const draftSlug = `rls-test-draft-${Date.now()}`;
  if (wantSeed && serviceKey) {
    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { error } = await admin.from("news").insert({
      slug: draftSlug,
      title: "RLS test — DRAFT (tidak boleh publik)",
      category: "Pengumuman",
      status: "draft",
    });
    if (!error) seeded = true;
    await admin.from("contact_messages").insert({
      name: "RLS Test",
      whatsapp: "628000000000",
      message: "Pesan uji RLS — tidak boleh terbaca publik.",
    });
  }
  console.log(
    seeded
      ? "Mode: --seed (draft + pesan uji ditambahkan, akan dihapus lagi)\n"
      : "Mode: HANYA BACA (pakai --seed untuk uji draft buatan)\n",
  );

  console.log("A. Data non-published tidak bocor");
  await expectNoRows("news draft tak terbaca anon", () =>
    anon.from("news").select("id,slug,status").eq("status", "draft"),
  );
  await expectNoRows("news soft-deleted tak terbaca anon", () =>
    anon.from("news").select("id").not("deleted_at", "is", null),
  );
  await expectNoRows("promo draft tak terbaca anon", () =>
    anon.from("promos").select("id,status").eq("status", "draft"),
  );
  await expectNoRows("produk nonaktif tak terbaca anon", () =>
    anon.from("products").select("id").eq("is_active", false),
  );
  if (seeded) {
    await expectNoRows("draft spesifik via slug langsung (IDOR)", () =>
      anon.from("news").select("id,title").eq("slug", draftSlug),
    );
  }

  console.log("\nB. Inbox kontak tidak bocor");
  await expectNoRows("contact_messages tak terbaca anon", () =>
    anon.from("contact_messages").select("id,name,whatsapp,message"),
  );

  console.log("\nC. Tulis publik ditolak");
  /**
   * PENTING: `error === null` TIDAK berarti tulisan berhasil. Bila RLS menyaring
   * baris, PostgREST membalas sukses dengan 0 baris terpengaruh. Jadi setiap
   * write diakhiri `.select()` agar mengembalikan baris yang BENAR-BENAR ditulis —
   * 0 baris = ditolak RLS. (Versi pertama skrip ini salah dan melaporkan
   * false positive di sini.)
   */
  const writes: [string, () => Result][] = [
    ["insert berita ditolak", () =>
      anon.from("news").insert({ slug: `x-${Date.now()}`, title: "x", category: "Produk" }).select()],
    ["insert kontak langsung ditolak (harus lewat server)", () =>
      anon.from("contact_messages").insert({ name: "x", whatsapp: "628", message: "xxxxxxxxxx" }).select()],
    ["update pengaturan ditolak", () =>
      anon.from("site_settings").update({ email: "hacked@x.com" }).eq("id", 1).select()],
    ["delete produk ditolak", () =>
      anon.from("products").delete().neq("id", "00000000-0000-0000-0000-000000000000").select()],
  ];
  for (const [name, run] of writes) {
    const { data, error } = await run();
    const err = error as { code?: string; message?: string } | null;
    if (err) pass(name, `ditolak DB (${err.code ?? err.message})`);
    else if (!data || data.length === 0) pass(name, "0 baris terpengaruh");
    else fail(name, `${data.length} baris DITULIS oleh anon!`);
  }

  console.log("\nD. Data publik tetap terbaca (kontrol negatif)");
  const { data: pub } = await anon.from("news").select("id").eq("status", "published");
  if (pub && pub.length > 0) pass("berita published terbaca", `${pub.length} baris`);
  else fail("berita published terbaca", "0 baris — RLS terlalu ketat / data kosong");

  // --- Bersihkan ---------------------------------------------------------
  if (seeded && serviceKey) {
    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    await admin.from("news").delete().eq("slug", draftSlug);
    await admin.from("contact_messages").delete().eq("name", "RLS Test");
  }

  console.log(
    failed === 0
      ? "\n\x1b[32m✓ Semua kontrol RLS lulus.\x1b[0m\n"
      : `\n\x1b[31m✗ ${failed} kebocoran ditemukan.\x1b[0m\n`,
  );
  process.exit(failed === 0 ? 0 : 1);
}

main();
