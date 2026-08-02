"use client";

import { Save } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

export function SaveBar({
  pending,
  error,
  onSave,
  saveLabel = "Simpan",
  children,
}: {
  pending: boolean;
  error: string | null;
  onSave: () => void;
  saveLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-line pt-5">
      {error ? (
        <p role="alert" className="rounded-btn bg-danger/10 px-3.5 py-2.5 text-body-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
      <div className="flex items-center justify-end gap-4">
        {children}
        <Button
          type="button"
          onClick={onSave}
          loading={pending}
          leftIcon={<Save className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />}
        >
          {pending ? "Menyimpan…" : saveLabel}
        </Button>
      </div>
    </div>
  );
}
