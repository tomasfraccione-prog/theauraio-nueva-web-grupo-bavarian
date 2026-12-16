import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Ingresar" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[400px] rounded-[20px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
        <p className="t-label text-gray-text">Grupo Bavarian</p>
        <h1 className="mt-2 text-[28px] font-extrabold leading-tight">Backoffice</h1>
        <p className="mt-1 text-[15px] text-gray-text">Ingresá con tu usuario del equipo.</p>
        <LoginForm />
      </div>
    </div>
  );
}
