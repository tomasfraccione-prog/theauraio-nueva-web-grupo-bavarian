import type { Metadata } from "next";
import AuthCard from "@/components/admin/AuthCard";
import { NewPasswordForm } from "@/components/admin/ResetForms";

export const metadata: Metadata = { title: "Nueva contraseña" };

export default function NewPasswordPage() {
  return (
    <AuthCard title="Nueva contraseña" subtitle="Elegí la contraseña con la que vas a ingresar al backoffice.">
      <NewPasswordForm />
    </AuthCard>
  );
}
