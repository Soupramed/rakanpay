import { Check, SignalHigh, Wifi, BatteryFull, House, ReceiptText, User } from "lucide-react";
import { sampleTransactions } from "@/lib/site";
import { iconMap } from "@/lib/icons";
import { formatRupiah } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

function Row({ t }: { t: (typeof sampleTransactions)[number] }) {
  const Icon = iconMap[t.icon];
  return (
    <li className="flex items-center gap-3 px-4 py-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
        <Icon className="size-[1.15rem]" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.8125rem] font-semibold leading-tight text-ink">{t.name}</p>
        <p className="tnum mt-0.5 truncate text-[0.6875rem] leading-tight text-ink-muted">{t.detail}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="tnum text-[0.8125rem] font-semibold leading-none text-ink">
          {formatRupiah(t.amount)}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-verified-50 px-2 py-0.5 text-[0.625rem] font-semibold leading-none text-[color:var(--color-verified-strong)]">
          <Check className="size-3" strokeWidth={3} aria-hidden />
          Berhasil
          <span className="tnum font-medium opacity-70">
            · {t.seconds.toFixed(1).replace(".", ",")}s
          </span>
        </span>
      </div>
    </li>
  );
}

function Tab({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <span
      className={`flex flex-col items-center gap-1 rounded-lg py-1 ${
        active ? "text-brand" : "text-ink-muted"
      }`}
    >
      {icon}
      <span className="text-[0.6rem] font-medium">{label}</span>
    </span>
  );
}

export function LiveTransactionStream() {
  // Daftar digandakan agar animasi translateY(-50%) berulang mulus tanpa jeda.
  const rows = [...sampleTransactions, ...sampleTransactions];

  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      {/* Aurora biru halus di belakang perangkat.
          Tanpa `filter: blur()`: elemen ini dianimasikan tanpa henti (rp-aurora),
          dan blur pada elemen beranimasi memaksa raster ulang tiap frame — mahal
          di CPU/GPU ponsel. Gradien radial sendiri sudah lembut, jadi pelunakan
          cukup dilakukan lewat falloff gradien (efek visual ~sama, biaya nol). */}
      <div
        aria-hidden
        className="rp-aurora pointer-events-none absolute -inset-10 -z-10"
        style={{
          background:
            "radial-gradient(58% 48% at 52% 42%, rgba(27,99,255,0.30), rgba(27,99,255,0.14) 42%, transparent 76%)",
        }}
      />

      {/* Bingkai perangkat */}
      <div className="rounded-[2.6rem] border border-[color:rgba(10,27,54,0.14)] bg-navy p-2.5 shadow-[var(--shadow-phone)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-surface">
          {/* Dynamic island */}
          <div
            aria-hidden
            className="absolute left-1/2 top-2.5 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-navy"
          />

          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pb-1 pt-3.5 text-ink">
            <span className="tnum text-[0.6875rem] font-semibold">19:41</span>
            <span className="flex items-center gap-1.5">
              <SignalHigh className="size-3.5" strokeWidth={2} aria-hidden />
              <Wifi className="size-3.5" strokeWidth={2} aria-hidden />
              <BatteryFull className="size-4" strokeWidth={2} aria-hidden />
            </span>
          </div>

          {/* Kartu saldo agen */}
          <div className="px-4 pt-2">
            <div className="rounded-2xl bg-gradient-to-br from-navy to-[#153c82] p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LogoMark className="size-7 rounded-lg shadow-none" />
                  <span className="text-[0.7rem] font-medium text-brand-100">Saldo aktif</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2 py-0.5 text-[0.625rem] font-medium">
                  <span className="relative flex size-1.5">
                    <span className="rp-live-ring absolute inline-flex size-full rounded-full bg-verified" />
                    <span className="rp-live-dot relative inline-flex size-1.5 rounded-full bg-verified" />
                  </span>
                  Live
                </span>
              </div>
              <p className="tnum mt-2 text-2xl font-semibold tracking-tight">Rp 2.480.500</p>
              <p className="tnum mt-1 text-[0.7rem] text-brand-100">
                + Rp 312.000 hari ini · 47 transaksi
              </p>
            </div>
          </div>

          {/* Label section */}
          <div className="flex items-center justify-between px-5 pb-1.5 pt-4">
            <span className="text-[0.75rem] font-semibold text-ink">Transaksi terkini</span>
            <span className="text-[0.625rem] font-medium text-ink-muted">Real-time</span>
          </div>

          {/* Aliran transaksi (signature) */}
          <div
            className="rp-stream rp-stream-mask relative h-[15rem] overflow-hidden"
            tabIndex={0}
            role="figure"
            aria-label="Aliran transaksi terkini yang berhasil. Ilustrasi. Arahkan kursor atau fokus untuk menjeda."
          >
            <ul className="rp-stream-track divide-y divide-line/70">
              {rows.map((t, i) => (
                <Row key={i} t={t} />
              ))}
            </ul>
          </div>

          {/* Tab bar (dekoratif, memberi konteks aplikasi) */}
          <div
            aria-hidden
            className="grid grid-cols-3 border-t border-line bg-surface px-3 pb-2 pt-1.5"
          >
            <Tab icon={<House className="size-[1.05rem]" strokeWidth={1.75} />} label="Beranda" active />
            <Tab icon={<ReceiptText className="size-[1.05rem]" strokeWidth={1.75} />} label="Riwayat" />
            <Tab icon={<User className="size-[1.05rem]" strokeWidth={1.75} />} label="Akun" />
          </div>
        </div>
      </div>

      {/* Kejujuran (desain.md §5) */}
      <p className="mt-3 text-center text-caption text-ink-muted">
        Ilustrasi antarmuka aplikasi · angka &amp; transaksi contoh
      </p>
    </div>
  );
}
