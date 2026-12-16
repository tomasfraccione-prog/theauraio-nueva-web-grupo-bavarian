"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signIn, type FormState } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, undefined);
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className="grid gap-1.5 text-[14px] font-semibold">
        Mail
        <input name="email" type="email" autoComplete="email" required className="adm-input" />
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold">
        Contraseña
        <input name="password" type="password" autoComplete="current-password" required className="adm-input" />
      </label>
      <Link href="/admin/recuperar" className="-mt-1 justify-self-end text-[13px] font-semibold text-gray-text underline-offset-4 hover:text-black hover:underline">
        ¿Olvidaste tu contraseña?
      </Link>
      {state?.error && <p role="alert" className="text-[14px] font-semibold text-[#b42318]">{state.error}</p>}
      <button disabled={pending} className="btn btn-dark mt-2 w-full disabled:opacity-60">{pending ? "Ingresando…" : "Ingresar"}</button>
    </form>
  );
}
