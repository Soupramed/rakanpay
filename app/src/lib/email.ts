import "server-only";
import { Resend } from "resend";

type ContactPayload = { nama: string; whatsapp: string; email?: string; pesan: string };

/**
 * Kirim notifikasi kontak via Resend. No-op anggun bila RESEND_API_KEY /
 * CONTACT_NOTIFY_EMAIL belum diset (pesan tetap tersimpan di DB).
 */
export async function sendContactNotification(p: ContactPayload): Promise<{ sent: boolean }> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!key || !to) return { sent: false };

  const from = process.env.CONTACT_FROM_EMAIL || "rakanponselofficial@gmail.com";
  const resend = new Resend(key);
  const esc = (s: string) => s.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  try {
    await resend.emails.send({
      from,
      to,
      replyTo: p.email || undefined,
      subject: `Pesan kontak baru dari ${p.nama}`,
      text: `Nama: ${p.nama}\nWhatsApp: ${p.whatsapp}\nEmail: ${p.email || "-"}\n\n${p.pesan}`,
      html:
        `<h2>Pesan kontak baru</h2>` +
        `<p><b>Nama:</b> ${esc(p.nama)}</p>` +
        `<p><b>WhatsApp:</b> ${esc(p.whatsapp)}</p>` +
        `<p><b>Email:</b> ${esc(p.email || "-")}</p>` +
        `<p><b>Pesan:</b><br/>${esc(p.pesan).replace(/\n/g, "<br/>")}</p>`,
    });
    return { sent: true };
  } catch {
    // Jangan gagalkan submit hanya karena email gagal; pesan sudah tersimpan.
    return { sent: false };
  }
}
