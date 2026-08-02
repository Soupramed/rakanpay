"use client";

import { useState, useTransition } from "react";
import { CheckCircle2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import { updateSettings } from "@/actions/settings";
import type { SettingsInput } from "@/lib/validators/content";
import { Labeled } from "./form-kit";
import { SaveBar } from "./SaveBar";

type Initial = {
  play_store_url: string;
  whatsapp: string;
  whatsapp_display: string;
  telegram: string;
  email: string;
  address: string;
  map_lat: number | null;
  map_lng: number | null;
  about_content: string;
  social_proof: { rating: number; reviews: number; downloads: string; unverified: boolean };
};

export function SettingsForm({ initial }: { initial: Initial }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const [f, setF] = useState({
    play_store_url: initial.play_store_url,
    whatsapp: initial.whatsapp,
    whatsapp_display: initial.whatsapp_display,
    telegram: initial.telegram,
    email: initial.email,
    address: initial.address,
    map_lat: initial.map_lat?.toString() ?? "",
    map_lng: initial.map_lng?.toString() ?? "",
    about_content: initial.about_content,
    rating: initial.social_proof.rating.toString(),
    reviews: initial.social_proof.reviews.toString(),
    downloads: initial.social_proof.downloads,
    unverified: initial.social_proof.unverified,
  });
  const up = (k: keyof typeof f, v: string | boolean) => {
    setF((s) => ({ ...s, [k]: v }));
    setSaved(false);
  };

  function submit() {
    setError(null);
    const input: SettingsInput = {
      play_store_url: f.play_store_url.trim(),
      whatsapp: f.whatsapp.trim(),
      whatsapp_display: f.whatsapp_display.trim(),
      telegram: f.telegram.trim(),
      email: f.email.trim(),
      address: f.address.trim(),
      map_lat: f.map_lat.trim() ? Number(f.map_lat) : null,
      map_lng: f.map_lng.trim() ? Number(f.map_lng) : null,
      about_content: f.about_content.trim(),
      social_proof: {
        rating: Number(f.rating) || 0,
        reviews: Number(f.reviews) || 0,
        downloads: f.downloads.trim(),
        unverified: f.unverified,
      },
    };
    startTransition(async () => {
      const res = await updateSettings(input);
      if (!res.ok) setError(res.error);
      else setSaved(true);
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-5">
        <h2 className="text-h3 text-ink">Tautan & kontak</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          <Labeled label="URL Play Store"><Input value={f.play_store_url} onChange={(e) => up("play_store_url", e.target.value)} /></Labeled>
          <Labeled label="WhatsApp CS (angka)" hint="mis. 6285373055427"><Input value={f.whatsapp} onChange={(e) => up("whatsapp", e.target.value)} /></Labeled>
          <Labeled label="WhatsApp tampilan" hint="mis. +62 853-7305-5427"><Input value={f.whatsapp_display} onChange={(e) => up("whatsapp_display", e.target.value)} /></Labeled>
          <Labeled label="Telegram (URL)"><Input value={f.telegram} onChange={(e) => up("telegram", e.target.value)} /></Labeled>
          <Labeled label="Email"><Input type="email" value={f.email} onChange={(e) => up("email", e.target.value)} /></Labeled>
          <Labeled label="Alamat"><Input value={f.address} onChange={(e) => up("address", e.target.value)} /></Labeled>
          <Labeled label="Peta — Latitude" hint="Opsional"><Input value={f.map_lat} onChange={(e) => up("map_lat", e.target.value)} /></Labeled>
          <Labeled label="Peta — Longitude" hint="Opsional"><Input value={f.map_lng} onChange={(e) => up("map_lng", e.target.value)} /></Labeled>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-h3 text-ink">Konten “Tentang Kami”</h2>
        <Labeled label="Paragraf pembuka" hint="Tampil di halaman Tentang Kami.">
          <Textarea value={f.about_content} onChange={(e) => up("about_content", e.target.value)} />
        </Labeled>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-h3 text-ink">Bukti sosial</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          <Labeled label="Rating" hint="0–5"><Input value={f.rating} onChange={(e) => up("rating", e.target.value)} /></Labeled>
          <Labeled label="Jumlah ulasan"><Input value={f.reviews} onChange={(e) => up("reviews", e.target.value)} /></Labeled>
          <Labeled label="Unduhan" hint="mis. 5.000+"><Input value={f.downloads} onChange={(e) => up("downloads", e.target.value)} /></Labeled>
        </div>
        <label className="flex items-center gap-3 text-body-sm text-ink">
          <input type="checkbox" checked={f.unverified} onChange={(e) => up("unverified", e.target.checked)} className="size-4 accent-[var(--color-brand)]" />
          Tandai angka belum terverifikasi resmi (tampilkan catatan di publik)
        </label>
      </section>

      {saved ? (
        <p className="inline-flex items-center gap-2 rounded-btn bg-verified-50 px-3.5 py-2.5 text-body-sm font-medium text-[color:var(--color-verified-strong)]">
          <CheckCircle2 className="size-4" strokeWidth={1.75} aria-hidden />
          Pengaturan tersimpan.
        </p>
      ) : null}

      <SaveBar pending={pending} error={error} onSave={submit} saveLabel="Simpan pengaturan" />
    </div>
  );
}
