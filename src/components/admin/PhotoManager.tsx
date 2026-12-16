"use client";
import { useState } from "react";
import { PHOTO_BUCKET, photoUrl } from "@/lib/supabase/config";
import { supabaseBrowser } from "@/lib/supabase/browser";

const MAX_MB = 8;

export default function PhotoManager({ initial, demo }: { initial: string[]; demo: boolean }) {
  const [paths, setPaths] = useState<string[]>(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");

  async function upload(files: FileList | null) {
    if (!files?.length || demo) return;
    setError("");
    const list = [...files];
    setBusy(list.length);
    const supabase = supabaseBrowser();
    for (const file of list) {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} no es una imagen.`);
      } else if (file.size > MAX_MB * 1024 * 1024) {
        setError(`${file.name} pesa más de ${MAX_MB} MB.`);
      } else {
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
        const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
        const { error: err } = await supabase.storage.from(PHOTO_BUCKET).upload(path, file, { cacheControl: "31536000", contentType: file.type });
        if (err) setError(`No se pudo subir ${file.name}: ${err.message}`);
        else setPaths((p) => [...p, path]);
      }
      setBusy((n) => n - 1);
    }
  }

  const move = (i: number, d: number) =>
    setPaths((p) => {
      const j = i + d;
      if (j < 0 || j >= p.length) return p;
      const n = [...p];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  return (
    <div>
      <input type="hidden" name="photos" value={JSON.stringify(paths)} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {paths.map((p, i) => (
          <figure key={p} className="group relative overflow-hidden rounded-[12px] bg-[#f1f0ec]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl(p)} alt="" className="aspect-[4/3] w-full object-cover" />
            {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-black px-2.5 py-1 text-[11px] font-bold text-white">PORTADA</span>}
            <div className="absolute inset-x-2 bottom-2 flex justify-between gap-1">
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Mover antes" className="h-8 w-8 rounded-full bg-white/95 text-[14px] font-bold disabled:opacity-40">‹</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === paths.length - 1} aria-label="Mover después" className="h-8 w-8 rounded-full bg-white/95 text-[14px] font-bold disabled:opacity-40">›</button>
              </div>
              <button type="button" onClick={() => setPaths((x) => x.filter((_, k) => k !== i))} className="h-8 rounded-full bg-white/95 px-3 text-[12px] font-bold text-[#b42318]">Quitar</button>
            </div>
          </figure>
        ))}
        <label className={`flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-[12px] border-2 border-dashed border-gray-line text-center text-[14px] font-semibold ${demo ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-black"}`}>
          <span className="text-[26px] leading-none">+</span>
          {busy > 0 ? `Subiendo ${busy}…` : "Agregar fotos"}
          <span className="text-[12px] font-medium text-gray-text">JPG, PNG o WebP · hasta {MAX_MB} MB</span>
          <input type="file" accept="image/*" multiple disabled={demo || busy > 0} className="sr-only" onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
        </label>
      </div>
      <p className="mt-2 text-[13px] text-gray-text">La primera foto es la portada. Usá las flechas para cambiar el orden.</p>
      {error && <p role="alert" className="mt-2 text-[14px] font-semibold text-[#b42318]">{error}</p>}
    </div>
  );
}
