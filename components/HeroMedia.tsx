"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Hero-Medium. Zeigt das Video, fällt aber auf das Foto zurück, wenn die Datei
 * fehlt oder der Nutzer reduzierte Bewegung eingestellt hat.
 */
export default function HeroMedia({ poster, alt }: { poster: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUseVideo(false);
      return;
    }
    // Autoplay kann trotz muted blockiert werden, dann bleibt das Poster stehen.
    videoRef.current?.play().catch(() => {});
  }, []);

  if (!useVideo) {
    return (
      <Image
        src={poster}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 47vw"
        className="object-cover object-[62%_center]"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      onError={() => setUseVideo(false)}
      className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
    >
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>
  );
}
