"use client";

import { useState } from "react";
import { Icon } from "./icons";

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <button type="button" onClick={share} className="inline-flex items-center gap-2 text-[14px] font-semibold">
      <span>{copied ? "Link copiado" : "Compartir"}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:bg-black hover:text-white">
        <Icon name="share" size={16} />
      </span>
    </button>
  );
}
