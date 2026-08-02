/**
 * Gerbang skor Lighthouse terhadap target prd.md §9 (roadmap Fase 5).
 *
 *   npx lighthouse http://localhost:3000/ --output=json --output-path=lh.json \
 *     --only-categories=performance,accessibility,best-practices,seo --quiet
 *   npm run assert:lighthouse -- lh.json
 *
 * Gerbang keras hanya untuk kategori yang STABIL di CI **dan** punya target angka di
 * prd.md §9: SEO & Accessibility ≥ 95. Performance (target §9: ≥ 90) dan Best Practices
 * (tanpa target angka di §9) hanya PERINGATAN — skor keduanya bergantung pada
 * CPU/jaringan runner CI dan biasanya lebih rendah dari perangkat nyata. Angka
 * yang mengikat untuk Performance adalah Lighthouse mobile pada build prod/preview.
 */
import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "lh.json";

/** Gerbang keras: skor minimum (skala 0–100) — hanya yang bertarget di prd.md §9. */
const GATES: Record<string, number> = {
  seo: 95,
  accessibility: 95,
};
/** Kategori yang dilaporkan sebagai peringatan (tak menggagalkan CI). */
const WARN: Record<string, number> = {
  performance: 90, // prd.md §9 target, tapi tak stabil di CI
  "best-practices": 95, // tanpa target angka eksplisit di §9
};

const pass = (name: string, detail = "") =>
  console.log(`  \x1b[32mLULUS\x1b[0m  ${name}${detail ? ` — ${detail}` : ""}`);
const fail = (name: string, detail: string) => {
  console.log(`  \x1b[31mGAGAL\x1b[0m  ${name} — ${detail}`);
};
const warn = (name: string, detail: string) =>
  console.log(`  \x1b[33mWARN \x1b[0m  ${name} — ${detail}`);

let lhr: { categories?: Record<string, { title?: string; score: number | null }> };
try {
  lhr = JSON.parse(readFileSync(file, "utf8"));
} catch {
  console.error(`\n✗ Tidak bisa membaca laporan Lighthouse: ${file}\n`);
  process.exit(1);
}

const cats = lhr.categories ?? {};
const toPct = (s: number | null | undefined) => (s == null ? null : Math.round(s * 100));

console.log(`\nLighthouse → ${file}\n`);

let failed = 0;
for (const [key, min] of Object.entries(GATES)) {
  const score = toPct(cats[key]?.score);
  const label = cats[key]?.title ?? key;
  if (score == null) {
    failed++;
    fail(label, "skor tidak ada di laporan");
  } else if (score >= min) {
    pass(label, `${score} ≥ ${min}`);
  } else {
    failed++;
    fail(label, `${score} < ${min}`);
  }
}

for (const [key, min] of Object.entries(WARN)) {
  const score = toPct(cats[key]?.score);
  const label = cats[key]?.title ?? key;
  if (score == null) warn(label, "skor tidak ada di laporan");
  else if (score >= min) pass(label, `${score} ≥ ${min}`);
  else warn(label, `${score} < ${min} — tak mengikat CI; verifikasi di build prod/preview`);
}

console.log(
  failed === 0
    ? "\n\x1b[32m✓ Semua gerbang Lighthouse lulus.\x1b[0m\n"
    : `\n\x1b[31m✗ ${failed} kategori di bawah target.\x1b[0m\n`,
);
process.exit(failed === 0 ? 0 : 1);
