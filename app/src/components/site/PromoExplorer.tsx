"use client";

import { useMemo, useState } from "react";
import { TicketPercent } from "lucide-react";
import { PromoCard } from "@/components/site/cards";
import { FilterChips } from "@/components/site/FilterChips";
import { EmptyState } from "@/components/site/EmptyState";
import { Button } from "@/components/ui/Button";
import type { Promo } from "@/lib/content";

export function PromoExplorer({ promos }: { promos: Promo[] }) {
  const [filter, setFilter] = useState("Aktif");
  const options = ["Aktif", "Berakhir", "Semua"];
  const counts = useMemo(
    () => ({
      Semua: promos.length,
      Aktif: promos.filter((p) => p.status === "Aktif").length,
      Berakhir: promos.filter((p) => p.status === "Berakhir").length,
    }),
    [promos],
  );

  const filtered = useMemo(() => {
    const active = promos.filter((p) => p.status === "Aktif");
    const ended = promos.filter((p) => p.status === "Berakhir");
    if (filter === "Aktif") return active;
    if (filter === "Berakhir") return ended;
    return [...active, ...ended];
  }, [promos, filter]);

  return (
    <div>
      <FilterChips options={options} value={filter} onChange={setFilter} counts={counts} label="Status promo" />
      {filtered.length > 0 ? (
        <div className="mt-9 grid gap-7 sm:grid-cols-2">
          {filtered.map((p) => (
            <PromoCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState
            icon={<TicketPercent className="size-7" strokeWidth={1.5} aria-hidden />}
            title={filter === "Aktif" ? "Belum ada promo aktif" : "Tidak ada promo di sini"}
            description={
              filter === "Aktif"
                ? "Promo baru muncul secara berkala. Unduh aplikasi agar tidak ketinggalan penawaran berikutnya."
                : "Coba ubah filter untuk melihat promo lain."
            }
            action={
              filter === "Aktif" ? undefined : (
                <Button variant="secondary" onClick={() => setFilter("Aktif")}>
                  Lihat promo aktif
                </Button>
              )
            }
          />
        </div>
      )}
    </div>
  );
}
