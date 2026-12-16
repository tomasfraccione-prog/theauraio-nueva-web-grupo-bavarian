import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Backoffice", template: "%s · Backoffice Grupo Bavarian" },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#efeee9]">{children}</div>;
}
