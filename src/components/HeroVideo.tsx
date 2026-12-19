"use client";

import { useEffect, useRef, useState } from "react";

// Video del hero: carga solo la versión que corresponde a la pantalla
// (horizontal en compu, vertical en celular). Si la persona pidió reducir el
// movimiento, queda la imagen fija.
const SOURCES = {
  desktop: { video: "/video/hero-desktop.mp4", poster: "/video/hero-desktop.webp" },
  mobile: { video: "/video/hero-mobile.mp4", poster: "/video/hero-mobile.webp" },
};

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pick = () => setSrc(still.matches ? null : wide.matches ? SOURCES.desktop.video : SOURCES.mobile.video);
    pick();
    wide.addEventListener("change", pick);
    still.addEventListener("change", pick);
    return () => {
      wide.removeEventListener("change", pick);
      still.removeEventListener("change", pick);
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.load();
    v.play().catch(() => {});
  }, [src]);

  return (
    <div className="absolute inset-0" aria-hidden>
      <picture>
        <source media="(min-width: 768px)" srcSet={SOURCES.desktop.poster} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SOURCES.mobile.poster} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      </picture>
      {src && (
        <video ref={ref} className="absolute inset-0 h-full w-full object-cover" muted loop playsInline autoPlay preload="auto" disablePictureInPicture>
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
