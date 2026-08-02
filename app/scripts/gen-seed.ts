/**
 * Generator seed.sql dari konten statis Fase 2 (sumber tunggal lib/content.ts).
 * Jalankan: npx tsx scripts/gen-seed.ts > supabase/seed.sql
 */
import { products, news, promos } from "../src/lib/content";

const q = (s: string) => "'" + String(s).replace(/'/g, "''") + "'";
const j = (v: unknown) => "'" + JSON.stringify(v).replace(/'/g, "''") + "'::jsonb";

const out: string[] = [];
out.push("-- AUTO-GENERATED oleh scripts/gen-seed.ts — jangan edit manual.");
out.push("-- Seed konten contoh RakanPay (Fase 2 → Supabase).\n");

out.push("-- Produk");
products.forEach((p, i) => {
  out.push(
    `insert into public.products (icon,title,slug,category,excerpt,tagline,features,steps,highlights,sort_order,is_active) values (` +
      `${q(p.icon)},${q(p.title)},${q(p.slug)},${q(p.category)},${q(p.excerpt)},${q(p.tagline)},` +
      `${j(p.features)},${j(p.steps)},${j(p.highlights)},${i},true) on conflict (slug) do nothing;`
  );
});

out.push("\n-- Berita");
news.forEach((n) => {
  out.push(
    `insert into public.news (slug,title,excerpt,category,cover,author,read_minutes,content,status,published_at) values (` +
      `${q(n.slug)},${q(n.title)},${q(n.excerpt)},${q(n.category)},${q(n.cover)},${q(n.author)},${n.readMinutes},` +
      `${j(n.content)},'published',${q(n.date)}::timestamptz) on conflict (slug) do nothing;`
  );
});

out.push("\n-- Promo");
promos.forEach((p) => {
  out.push(
    `insert into public.promos (slug,title,description,tag,code,long_desc,mechanism,terms,starts_at,ends_at,status) values (` +
      `${q(p.slug)},${q(p.title)},${q(p.desc)},${q(p.tag)},${p.code ? q(p.code) : "null"},${q(p.longDesc)},` +
      `${j(p.mechanism)},${j(p.terms)},${q(p.startsAt)}::date,${q(p.endsAt)}::date,'published') on conflict (slug) do nothing;`
  );
});

out.push("\n-- Pengaturan (singleton)");
out.push(
  `insert into public.site_settings (id,play_store_url,whatsapp,whatsapp_display,telegram,email,address,about_content,social_proof) values (` +
    `1,'https://play.google.com/store/apps/details?id=com.otoreport.rakandigital',` +
    `'6285373055427','+62 853-7305-5427','','official@rakanponsel.co.id','Indonesia',` +
    `'RakanPay lahir dari kebutuhan sederhana: pemilik konter dan reseller butuh satu aplikasi yang bisa diandalkan untuk melayani pulsa, tagihan, dan pembayaran digital.',` +
    `'{"rating":4.6,"reviews":128,"downloads":"5.000+","unverified":true}'::jsonb) on conflict (id) do nothing;`
);

console.log(out.join("\n"));
