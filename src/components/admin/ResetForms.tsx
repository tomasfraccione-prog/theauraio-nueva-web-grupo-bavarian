"use client";
import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, updatePassword, type FormState, type ResetState } from "@/app/admin/actions";

const lbl = "grid gap-1.5 text-[14px] font-semibold";

export function RequestResetForm() {
  const [state, action, pending] = useActionState<ResetState, FormData>(requestPasswordReset, undefined);
  if (state?.sent)
    return (
      <div className="mt-6 grid gap-4">
        <p role="status" className="rounded-[12px] bg-[#e3f6ea] px-4 py-3 text-[14px] font-semibold text-[#0f6b34]">
          Si el mail está dado de alta, te llega un link para elegir una contraseña nueva. Abrilo desde este mismo navegador.
        </p>
        <Link href="/admin/login" className="btn btn-outline w-full">Volver al ingreso</Link>
      </div>
    );
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className={lbl}>
        Mail
        <input name="email" type="email" autoComplete="email" required className="adm-input" />
      </label>
      {state?.error && <p role="alert" className="text-[14px] font-semibold text-[#b42318]">{state.error}</p>}
      <button disabled={pending} className="btn btn-dark mt-2 w-full disabled:opacity-60">{pending ? "Enviando…" : "Enviar link"}</button>
      <Link href="/admin/login" className="justify-self-center text-[13px] font-semibold text-gray-text hover:text-black">Volver al ingreso</Link>
    </form>
  );
}

export function NewPasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(updatePassword, undefined);
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className={lbl}>
        Contraseña nueva
        <input name="password" type="password" autoComplete="new-password" minLength={8} required className="adm-input" />
      </label>
      <label className={lbl}>
        Repetila
        <input name="confirm" type="password" autoComplete="new-password" minLength={8} required className="adm-input" />
      </label>
      <p className="text-[13px] text-gray-text">Al menos 8 caracteres.</p>
      {state?.error && <p role="alert" className="text-[14px] font-semibold text-[#b42318]">{state.error}</p>}
      <button disabled={pending} className="btn btn-dark mt-2 w-full disabled:opacity-60">{pending ? "Guardando…" : "Guardar contraseña"}</button>
    </form>
  );
}
