import { z } from "zod";

const slug = z
  .string()
  .trim()
  .min(2, "Slug terlalu pendek.")
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung.");

const iconKey = z.enum([
  "pulsa", "data", "pln", "bpjs", "pdam", "qris", "emoney", "etoll",
  "deposit", "transfer", "shield", "bolt", "clock", "wallet", "headset",
]);

const status = z.enum(["draft", "published"]);

/* ----------------------------- Produk ----------------------------- */
export const productSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug,
  category: z.string().trim().min(2).max(60),
  icon: iconKey,
  excerpt: z.string().trim().max(300).default(""),
  tagline: z.string().trim().max(600).default(""),
  features: z.array(z.string().trim().min(1).max(300)).max(12).default([]),
  steps: z
    .array(z.object({ title: z.string().trim().min(1).max(120), desc: z.string().trim().max(400) }))
    .max(8)
    .default([]),
  highlights: z
    .array(z.object({ label: z.string().trim().min(1).max(80), value: z.string().trim().min(1).max(80) }))
    .max(6)
    .default([]),
  image_path: z.string().trim().max(400).nullish(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_active: z.boolean().default(true),
});
export type ProductInput = z.infer<typeof productSchema>;

/* ----------------------------- Berita ----------------------------- */
const newsBlock = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: z.string().min(1).max(4000) }),
  z.object({ type: z.literal("h2"), text: z.string().min(1).max(200) }),
  z.object({ type: z.literal("ul"), items: z.array(z.string().min(1).max(400)).min(1).max(20) }),
  z.object({ type: z.literal("quote"), text: z.string().min(1).max(1000), cite: z.string().max(120).optional() }),
]);

export const newsSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug,
  excerpt: z.string().trim().max(400).default(""),
  category: z.string().trim().min(2).max(60),
  cover: iconKey,
  author: z.string().trim().min(2).max(80).default("Tim RakanPay"),
  read_minutes: z.coerce.number().int().min(1).max(60).default(3),
  content: z.array(newsBlock).max(60).default([]),
  thumbnail_path: z.string().trim().max(400).nullish(),
  status,
  // ISO datetime opsional; bila kosong & status published, action mengisi now().
  published_at: z.string().trim().nullish(),
});
export type NewsInput = z.infer<typeof newsSchema>;

/* ------------------------------ Promo ------------------------------ */
export const promoSchema = z
  .object({
    title: z.string().trim().min(2).max(160),
    slug,
    description: z.string().trim().max(400).default(""),
    tag: z.string().trim().max(60).default(""),
    code: z.string().trim().max(40).nullish(),
    long_desc: z.string().trim().max(2000).default(""),
    mechanism: z.array(z.string().trim().min(1).max(400)).max(12).default([]),
    terms: z.array(z.string().trim().min(1).max(400)).max(16).default([]),
    banner_path: z.string().trim().max(400).nullish(),
    starts_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal mulai wajib."),
    ends_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal salah.")
      .nullish()
      .or(z.literal("")),
    status,
  })
  .refine((v) => !v.ends_at || v.ends_at >= v.starts_at, {
    message: "Tanggal berakhir tidak boleh sebelum tanggal mulai.",
    path: ["ends_at"],
  });
export type PromoInput = z.infer<typeof promoSchema>;

/* --------------------------- Pengaturan --------------------------- */
export const settingsSchema = z.object({
  play_store_url: z.string().trim().url("URL Play Store belum benar.").max(400).or(z.literal("")),
  whatsapp: z.string().trim().max(25).default(""),
  whatsapp_display: z.string().trim().max(40).default(""),
  telegram: z.string().trim().max(200).default(""),
  email: z.string().trim().email().max(150).or(z.literal("")).default(""),
  address: z.string().trim().max(400).default(""),
  map_lat: z.coerce.number().min(-90).max(90).nullish(),
  map_lng: z.coerce.number().min(-180).max(180).nullish(),
  about_content: z.string().trim().max(2000).default(""),
  social_proof: z
    .object({
      rating: z.coerce.number().min(0).max(5),
      reviews: z.coerce.number().int().min(0),
      downloads: z.string().trim().max(40),
      unverified: z.boolean(),
    })
    .default({ rating: 4.6, reviews: 128, downloads: "5.000+", unverified: true }),
});
export type SettingsInput = z.infer<typeof settingsSchema>;
