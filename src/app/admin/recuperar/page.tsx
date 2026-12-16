import type { Metadata } from "next";
import AuthCard from "@/components/admin/AuthCard";
import { RequestResetForm } from "@/components/admin/ResetForms";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function RecoverPage() {
  return (
    <AuthCard title="Recuperar contraseña" subtitle="Te mandamos un link para elegir una nueva.">
      <RequestResetForm />
    </AuthCard>
  );
}
