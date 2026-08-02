"use client";

import { useActionState } from "react";
import { LogIn } from "lucide-react";
import { signInAction, type AuthState } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Input";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(signInAction, null);
  return (
    <form action={action} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={next} />
      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="admin@rakanponsel.co.id" />
      </Field>
      <Field label="Password" htmlFor="password">
        <Input id="password" name="password" type="password" autoComplete="current-password" required placeholder="••••••••••••" />
      </Field>
      {state?.error ? (
        <p role="alert" className="rounded-btn bg-danger/10 px-3.5 py-2.5 text-body-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" size="lg" fullWidth loading={pending} leftIcon={<LogIn className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />}>
        {pending ? "Memproses…" : "Masuk"}
      </Button>
    </form>
  );
}
