/**
 * Verifikasi header keamanan + artefak SEO pada server yang BENAR-BENAR jalan
 * (security.md A05, roadmap Fase 5).
 *
 * Jalankan terhadap build produksi — bukan `next dev`, karena header CSP dan
 * perilaku cache berbeda:
 *   npm run build && PORT=3210 npm start
 *   BASE_URL=http://localhost:3210 npm run verify:headers
 *
 * Termasuk cek og:image di SETIAP halaman. Ini bukan basa-basi: halaman yang
 * mendeklarasikan `openGraph` sendiri diam-diam membuang gambar berbasis-file
 * milik root, dan satu-satunya gejalanya adalah link tanpa gambar saat dibagikan
 * ke WhatsApp — tak ada error, tak ada warning build. Lihat lib/seo.ts.
 */
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

let failed = 0;
const pass = (name: string, detail = "") =>
  console.log(`  \x1b[32mLULUS\x1b[0m  ${name}${detail ? ` — ${detail}` : ""}`);
const fail = (name: string, detail: string) => {
  failed++;
  console.log(`  \x1b[31mGAGAL\x1b[0m  ${name} — ${detail}`);
};

const PAGES = ["/", "/produk", "/promo", "/berita", "/kontak", "/tentang-kami"];

/** Header yang wajib ada di SEMUA respons. */
const REQUIRED: Record<string, RegExp> = {
  "x-content-type-options": /nosniff/i,
  "x-frame-options": /DENY/i,
  "referrer-policy": /strict-origin-when-cross-origin/i,
  "strict-transport-security": /max-age=\d{7,}/i,
  "permissions-policy": /camera=\(\)/i,
};

/** Directive CSP yang wajib, apa pun profilnya. */
const CSP_REQUIRED = [
  "default-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
];

async function main() {
  console.log(`\nVerifikasi header & SEO → ${BASE}\n`);

  console.log("A. Header keamanan (halaman publik)");
  const res = await fetch(BASE);
  for (const [header, re] of Object.entries(REQUIRED)) {
    const v = res.headers.get(header);
    if (v && re.test(v)) pass(header, v.slice(0, 48));
    else fail(header, v ? `nilai tak terduga: ${v}` : "TIDAK ADA");
  }
  // Negatif: stack/versi tidak boleh bocor (A05 — poweredByHeader: false).
  const powered = res.headers.get("x-powered-by");
  if (powered) fail("x-powered-by disembunyikan", `masih terkirim: ${powered}`);
  else pass("x-powered-by disembunyikan", "tidak ada");

  console.log("\nB. Content-Security-Policy");
  const csp = res.headers.get("content-security-policy") ?? "";
  if (!csp) fail("CSP terpasang", "TIDAK ADA");
  else {
    pass("CSP terpasang");
    for (const d of CSP_REQUIRED) {
      if (csp.includes(d)) pass(`directive: ${d}`);
      else fail(`directive: ${d}`, "hilang");
    }
    // Publik boleh 'unsafe-inline' (lihat lib/security/csp.ts), TAPI tidak boleh eval.
    if (csp.includes("'unsafe-eval'")) fail("tanpa 'unsafe-eval' di produksi", "ADA — build dev?");
    else pass("tanpa 'unsafe-eval' di produksi");
  }

  console.log("\nC. Admin: CSP ketat (nonce) + wajib login");
  const admin = await fetch(`${BASE}/admin`, { redirect: "manual" });
  const adminCsp = admin.headers.get("content-security-policy") ?? "";
  if (admin.status === 307 || admin.status === 302) {
    pass("/admin tanpa sesi dialihkan", `${admin.status} → ${admin.headers.get("location")}`);
  } else fail("/admin tanpa sesi dialihkan", `status ${admin.status} (harusnya redirect)`);
  if (/'nonce-[a-f0-9]+'/.test(adminCsp) && adminCsp.includes("'strict-dynamic'")) {
    pass("CSP admin memakai nonce + strict-dynamic");
  } else fail("CSP admin memakai nonce + strict-dynamic", "profil ketat tidak aktif");
  if (adminCsp.includes("script-src") && !/script-src[^;]*'unsafe-inline'/.test(adminCsp)) {
    pass("script-src admin tanpa 'unsafe-inline'");
  } else fail("script-src admin tanpa 'unsafe-inline'", "masih mengizinkan inline script");

  console.log("\nD. SEO: robots & sitemap");
  const robots = await (await fetch(`${BASE}/robots.txt`)).text();
  if (robots.includes("Disallow: /admin")) pass("robots.txt melarang /admin");
  else fail("robots.txt melarang /admin", "tidak ada aturan Disallow");

  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const urls = (sitemap.match(/<url>/g) ?? []).length;
  if (urls > 0) pass("sitemap.xml terisi", `${urls} URL`);
  else fail("sitemap.xml terisi", "0 URL");

  if (/admin|\/api\/|ui-kit/i.test(sitemap)) {
    fail("sitemap bebas route privat", "ada /admin, /api, atau /ui-kit!");
  } else pass("sitemap bebas route privat");

  console.log("\nE. Metadata per halaman (canonical, og:image, JSON-LD)");
  for (const path of PAGES) {
    const html = await (await fetch(`${BASE}${path}`)).text();
    const label = path === "/" ? "/ (beranda)" : path;
    const has = (re: RegExp) => re.test(html);
    const missing: string[] = [];
    if (!has(/<link rel="canonical"/)) missing.push("canonical");
    if (!has(/property="og:image"/)) missing.push("og:image");
    if (!has(/property="og:title"/)) missing.push("og:title");
    if (!has(/application\/ld\+json/)) missing.push("JSON-LD");
    if (missing.length === 0) pass(label, "canonical + og:image + og:title + JSON-LD");
    else fail(label, `hilang: ${missing.join(", ")}`);
  }

  console.log(
    failed === 0
      ? "\n\x1b[32m✓ Semua header & artefak SEO lulus.\x1b[0m\n"
      : `\n\x1b[31m✗ ${failed} pemeriksaan gagal.\x1b[0m\n`,
  );
  process.exit(failed === 0 ? 0 : 1);
}

main();
