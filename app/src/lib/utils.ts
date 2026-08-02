/** Gabung className tanpa dependency; falsy diabaikan. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

const idr = new Intl.NumberFormat("id-ID");

/** Format nominal rupiah dengan pemisah ribuan Indonesia. */
export function formatRupiah(value: number, withPrefix = true): string {
  return (withPrefix ? "Rp " : "") + idr.format(value);
}

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const BULAN_SINGKAT = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

/**
 * Tanggal gaya Indonesia dari string ISO "YYYY-MM-DD".
 * Deterministik (tanpa Intl/timezone) agar aman untuk SSR + hydrate.
 * `short` → "5 Jul 2026", default → "5 Juli 2026".
 */
export function formatTanggal(iso: string, short = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const bulan = (short ? BULAN_SINGKAT : BULAN)[m - 1] ?? "";
  return `${d} ${bulan} ${y}`;
}

/** Rentang tanggal ringkas, mis. "1–31 Jul 2026". */
export function formatPeriode(startIso: string, endIso: string): string {
  const [sy, sm, sd] = startIso.split("-").map(Number);
  const [ey, em, ed] = endIso.split("-").map(Number);
  if (!sy || !ey) return `${formatTanggal(startIso, true)} – ${formatTanggal(endIso, true)}`;
  // sama bulan & tahun → "1–31 Jul 2026"
  if (sy === ey && sm === em) return `${sd}–${ed} ${BULAN_SINGKAT[sm - 1]} ${sy}`;
  // sama tahun → "20 Jun – 31 Jul 2026"
  if (sy === ey) return `${sd} ${BULAN_SINGKAT[sm - 1]} – ${ed} ${BULAN_SINGKAT[em - 1]} ${ey}`;
  return `${formatTanggal(startIso, true)} – ${formatTanggal(endIso, true)}`;
}

/** Link WhatsApp dengan pesan awal opsional. */
export function waLink(phone: string, text?: string): string {
  const base = `https://wa.me/${phone.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
