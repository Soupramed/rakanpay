"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { site } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { waLink } from "@/lib/utils";

type Values = { nama: string; whatsapp: string; email: string; pesan: string; perusahaan: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "loading" | "success";

const EMPTY: Values = { nama: "", whatsapp: "", email: "", pesan: "", perusahaan: "" };
const ORDER: (keyof Values)[] = ["nama", "whatsapp", "email", "pesan"];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.nama.trim().length < 2) e.nama = "Isi nama Anda.";
  const digits = v.whatsapp.replace(/\D/g, "");
  if (!v.whatsapp.trim()) e.whatsapp = "Isi nomor WhatsApp yang bisa dihubungi.";
  else if (digits.length < 8 || digits.length > 15)
    e.whatsapp = "Nomor WhatsApp tidak valid — gunakan angka, mis. 0853xxxxxxxx.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Format email belum benar.";
  if (!v.pesan.trim()) e.pesan = "Tulis pesan Anda.";
  else if (v.pesan.trim().length < 10)
    e.pesan = "Pesan terlalu singkat — jelaskan sedikit lebih detail.";
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  function update<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Honeypot: bila terisi, hentikan diam-diam (bot).
    if (values.perusahaan) {
      setStatus("success");
      return;
    }
    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = ORDER.find((k) => found[k]);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    setFormError(null);
    setStatus("loading");
    try {
      const res = await fetch("/api/kontak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: values.nama.trim(),
          whatsapp: values.whatsapp.trim(),
          email: values.email.trim(),
          pesan: values.pesan.trim(),
          perusahaan: values.perusahaan,
          elapsedMs: Date.now() - startedAt,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setStatus("idle");
        setFormError(data?.error ?? "Gagal mengirim pesan. Coba lagi atau hubungi via WhatsApp.");
        return;
      }
      // Konversi (prd.md §10). Bot yang tertangkap honeypot keluar lebih awal,
      // jadi event ini hanya mewakili lead manusia.
      trackEvent("contact_submit", { location: "kontak" });
      setStatus("success");
    } catch {
      setStatus("idle");
      setFormError("Tidak dapat terhubung. Periksa koneksi atau hubungi via WhatsApp.");
    }
  }

  if (status === "success") {
    const waMsg = `Halo RakanPay, saya ${values.nama || "calon agen"}.${
      values.pesan ? ` ${values.pesan}` : ""
    }`;
    return (
      <div className="rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-verified-50 text-[color:var(--color-verified-strong)]">
          <CheckCircle2 className="size-7" strokeWidth={1.75} aria-hidden />
        </span>
        <h3 className="mt-4 text-h3 text-ink">Terima kasih, {values.nama.trim() || "Sahabat Rakan"}!</h3>
        <p className="mt-2 text-body-sm text-ink-muted">
          Pesan Anda sudah kami terima dan tim akan menghubungi Anda kembali. Untuk balasan tercepat,
          lanjutkan percakapan langsung dengan tim CS lewat WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={waLink(site.whatsapp, waMsg)}
            data-ga-event="click_cs"
            data-ga-location="kontak_sukses"
            data-ga-channel="whatsapp"
            leftIcon={<MessageCircle className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />}
          >
            Lanjut via WhatsApp
          </ButtonLink>
          <Button
            variant="secondary"
            onClick={() => {
              setValues(EMPTY);
              setStatus("idle");
            }}
          >
            Kirim pesan lain
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-card border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="flex flex-col gap-5">
        <Field label="Nama" htmlFor="nama" required error={errors.nama}>
          <Input
            id="nama"
            name="nama"
            autoComplete="name"
            value={values.nama}
            onChange={(e) => update("nama", e.target.value)}
            aria-invalid={!!errors.nama}
            aria-describedby={errors.nama ? "nama-error" : undefined}
            placeholder="Nama lengkap Anda"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Nomor WhatsApp"
            htmlFor="whatsapp"
            required
            error={errors.whatsapp}
            hint={errors.whatsapp ? undefined : "Untuk kami hubungi kembali."}
          >
            <Input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
              aria-invalid={!!errors.whatsapp}
              aria-describedby={errors.whatsapp ? "whatsapp-error" : "whatsapp-hint"}
              placeholder="0853xxxxxxxx"
            />
          </Field>

          <Field
            label="Email"
            htmlFor="email"
            error={errors.email}
            hint={errors.email ? undefined : "Opsional."}
          >
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : "email-hint"}
              placeholder="nama@email.com"
            />
          </Field>
        </div>

        <Field label="Pesan" htmlFor="pesan" required error={errors.pesan}>
          <Textarea
            id="pesan"
            name="pesan"
            value={values.pesan}
            onChange={(e) => update("pesan", e.target.value)}
            aria-invalid={!!errors.pesan}
            aria-describedby={errors.pesan ? "pesan-error" : undefined}
            placeholder="Ceritakan kebutuhan Anda — mis. ingin jadi agen, tanya layanan, atau kerja sama."
          />
        </Field>

        {/* Honeypot anti-spam — tersembunyi dari manusia (security.md). */}
        <div className="absolute -left-[9999px]" aria-hidden>
          <label htmlFor="perusahaan">Jangan isi kolom ini</label>
          <input
            id="perusahaan"
            name="perusahaan"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.perusahaan}
            onChange={(e) => update("perusahaan", e.target.value)}
          />
        </div>

        {formError ? (
          <p role="alert" className="rounded-btn bg-danger/10 px-3.5 py-2.5 text-body-sm font-medium text-danger">
            {formError}
          </p>
        ) : null}

        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="submit"
            size="lg"
            loading={status === "loading"}
            leftIcon={<Send className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />}
          >
            {status === "loading" ? "Mengirim…" : "Kirim pesan"}
          </Button>
          <p className="text-caption text-ink-muted">
            Dengan mengirim, Anda setuju kami menghubungi Anda kembali.
          </p>
        </div>
      </div>
    </form>
  );
}
