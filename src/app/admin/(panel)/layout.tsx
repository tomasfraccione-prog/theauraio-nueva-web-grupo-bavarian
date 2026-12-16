import Link from "next/link";
import { signOut } from "../actions";
import { adminSession } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await adminSession();

  return (
    <>
      {session.demo && (
        <div className="bg-[#fff4d6] text-center text-[13px] font-semibold text-[#5c4300]">
          <p className="px-4 py-2">Modo demo: ves el stock de ejemplo y los cambios no se guardan hasta conectar Supabase.</p>
        </div>
      )}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-black text-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:px-8">
          <Link href="/admin" className="flex items-baseline gap-2">
            <span className="text-[17px] font-extrabold">Grupo Bavarian</span>
            <span className="text-[13px] font-semibold text-white/60">Backoffice</span>
          </Link>
          <nav className="flex items-center gap-1 text-[14px] font-semibold">
            <Link href="/admin" className="rounded-full px-3 py-1.5 hover:bg-white/10">Vehículos</Link>
            <Link href="/" target="_blank" className="rounded-full px-3 py-1.5 text-white/70 hover:bg-white/10 hover:text-white">Ver sitio ↗</Link>
          </nav>
          <div className="ml-auto flex items-center gap-3 text-[13px]">
            {session.email && <span className="hidden text-white/70 sm:inline">{session.email}</span>}
            {!session.demo && (
              <form action={signOut}>
                <button className="rounded-full border border-white/30 px-3.5 py-1.5 font-semibold hover:bg-white hover:text-black">Salir</button>
              </form>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 md:py-10">
        {session.isStaff ? (
          children
        ) : (
          <div className="mx-auto max-w-md rounded-[16px] bg-white p-8 text-center">
            <h1 className="text-[22px] font-extrabold">Tu usuario no tiene permisos</h1>
            <p className="mt-2 text-gray-text">Pedile a un administrador que te sume al equipo del backoffice.</p>
          </div>
        )}
      </main>
    </>
  );
}
