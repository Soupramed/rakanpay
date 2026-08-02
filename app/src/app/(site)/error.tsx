"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Catat ke konsol; integrasi pelaporan menyusul (security/observability).
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] items-center py-24">
      <div className="mx-auto max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-danger-50 text-danger ring-1 ring-inset ring-danger/15">
          <TriangleAlert className="size-7" strokeWidth={1.75} aria-hidden />
        </span>
        <h1 className="mt-6 text-h2 text-ink">Ada yang tidak beres sebentar</h1>
        <p className="mx-auto mt-3 max-w-sm text-pretty text-body-sm text-ink-muted">
          Halaman ini gagal dimuat. Coba muat ulang — biasanya berhasil di percobaan kedua. Jika
          masih bermasalah, hubungi tim kami.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            onClick={reset}
            leftIcon={<RotateCcw className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />}
          >
            Coba lagi
          </Button>
          <ButtonLink href="/kontak" variant="secondary">
            Hubungi kami
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
