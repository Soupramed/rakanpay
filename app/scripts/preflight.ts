/**
 * Pre-flight Fase 5: cek env mana yang siap SEBELUM menjalankan verifikasi.
 * Informasional (tak menggagalkan) — memberi tahu uji mana yang bisa dijalankan
 * dan apa yang mati bila sebuah var kosong. Terkait: docs/fase5-verifikasi.md.
 *
 *   npm run preflight
 *
 * Membaca app/.env.local bila ada, lalu process.env (tak menimpa yang sudah ada).
 */
import { readFileSync } from "node:fs";

try {
  const raw = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  for (const line of raw.split("\n")) {
    const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
    if (m) process.env[m[1]] ??= m[2].split(" #")[0].trim();
  }
  console.log("\nSumber: app/.env.local (+ process.env)\n");
} catch {
  console.log("\nSumber: process.env saja (app/.env.local tidak ditemukan)\n");
}

type Check = { key: string; need: "required" | "optional"; enables: string; missing: string };

const CHECKS: Check[] = [
  { key: "NEXT_PUBLIC_SITE_URL", need: "required", enables: "URL kanonik & OG absolut (SEO)", missing: "canonical/OG jatuh ke domain default" },
  { key: "NEXT_PUBLIC_SUPABASE_URL", need: "optional", enables: "CMS + verify:rls/contact", missing: "situs mode fallback (konten statis)" },
  { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", need: "optional", enables: "baca data publik + verify:rls", missing: "verify:rls tak bisa jalan" },
  { key: "SUPABASE_SERVICE_ROLE_KEY", need: "optional", enables: "simpan kontak + verify:contact + verify:rls --seed", missing: "form kontak tak tersimpan; --seed & verify:contact skip" },
  { key: "NEXT_PUBLIC_GA_ID", need: "optional", enables: "GA4 + event konversi", missing: "GA tidak dimuat (event tak terlacak)" },
  { key: "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION", need: "optional", enables: "verifikasi Search Console (meta tag)", missing: "pakai verifikasi DNS TXT sebagai gantinya" },
  { key: "RESEND_API_KEY", need: "optional", enables: "notifikasi email kontak", missing: "kontak tetap tersimpan, tanpa email" },
  { key: "CONTACT_NOTIFY_EMAIL", need: "optional", enables: "tujuan notifikasi kontak", missing: "email notifikasi tak terkirim" },
  { key: "REVALIDATE_SECRET", need: "optional", enables: "proteksi webhook revalidate (A08)", missing: "webhook ISR tak terlindungi/nonaktif" },
];

const green = (s: string) => `\x1b[32m${s}\x1b[0m`;
const yellow = (s: string) => `\x1b[33m${s}\x1b[0m`;
const red = (s: string) => `\x1b[31m${s}\x1b[0m`;

let missingRequired = 0;
for (const c of CHECKS) {
  const set = Boolean(process.env[c.key]?.trim());
  const tag = set ? green("SET   ") : c.need === "required" ? red("MISSING") : yellow("kosong ");
  if (!set && c.need === "required") missingRequired++;
  const note = set ? c.enables : c.missing;
  console.log(`  ${tag}  ${c.key.padEnd(38)} ${note}`);
}

// Ringkas: uji mana yang siap dijalankan.
const has = (k: string) => Boolean(process.env[k]?.trim());
const ready = {
  "verify:headers": true, // hanya butuh server jalan (mode fallback pun cukup)
  "verify:rls": has("NEXT_PUBLIC_SUPABASE_URL") && has("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  "verify:contact": has("SUPABASE_SERVICE_ROLE_KEY"),
  "GA4 Realtime": has("NEXT_PUBLIC_GA_ID"),
};

console.log("\nKesiapan verifikasi:");
for (const [name, ok] of Object.entries(ready)) {
  console.log(`  ${ok ? green("siap ") : yellow("belum")}  ${name}`);
}

console.log(
  missingRequired === 0
    ? `\n${green("✓")} Env inti siap. Lihat docs/fase5-verifikasi.md untuk urutan uji.\n`
    : `\n${red("!")} ${missingRequired} env wajib kosong — isi dulu sebelum build/verifikasi.\n`,
);
// Informasional: keluar 0 kecuali env WAJIB kosong.
process.exit(missingRequired === 0 ? 0 : 1);
