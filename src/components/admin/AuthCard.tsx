export default function AuthCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[400px] rounded-[20px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
        <p className="t-label text-gray-text">Grupo Bavarian</p>
        <h1 className="mt-2 text-[28px] font-extrabold leading-tight">{title}</h1>
        <p className="mt-1 text-[15px] text-gray-text">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}
