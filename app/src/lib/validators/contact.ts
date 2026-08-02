import { z } from "zod";

/**
 * Skema form kontak publik (validasi server, security.md).
 *
 * SETIAP batas diberi pesan Indonesia sendiri — termasuk `.max()`. Pesan bawaan
 * Zod berbahasa Inggris dan membocorkan bentuk skema ("expected string to have
 * <=2000 characters"); pesan itu dipantulkan apa adanya ke publik oleh
 * api/kontak/route.ts.
 */
export const contactSchema = z.object({
  nama: z.string().trim().min(2, "Nama terlalu pendek.").max(100, "Nama terlalu panjang."),
  whatsapp: z
    .string()
    .trim()
    .min(8, "Nomor WhatsApp tidak valid.")
    .max(25, "Nomor WhatsApp tidak valid.")
    .refine((v) => {
      const d = v.replace(/\D/g, "");
      return d.length >= 8 && d.length <= 15;
    }, "Nomor WhatsApp tidak valid."),
  email: z
    .string()
    .trim()
    .max(150, "Email terlalu panjang.")
    .email("Format email belum benar.")
    .optional()
    .or(z.literal("")),
  pesan: z
    .string()
    .trim()
    .min(10, "Pesan terlalu singkat.")
    .max(2000, "Pesan terlalu panjang (maksimal 2000 karakter)."),
  // Honeypot — harus kosong (diisi = bot).
  perusahaan: z.string().optional(),
  // Waktu isi form (ms) — terlalu cepat = bot.
  elapsedMs: z.number().nonnegative().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
