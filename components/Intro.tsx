"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Tempo: alle Zeiten des Intros werden damit multipliziert (größer = langsamer).
const PACE = 1.7;
// Ablauf in ms, passend zu den Keyframes in globals.css.
const LEAVE_AT = 4000 * PACE;
const LEAVE_DURATION = 1200;
// Laden die Bilder nicht rechtzeitig, wird das Intro übersprungen statt zu warten.
const LOAD_TIMEOUT = 3000;

const STORAGE_KEY = "hayy-intro";

type State = "wait" | "play" | "leave" | "done";

// Blätter fallen nur aus der Herbsthälfte (links). x/y in % des Baums,
// delay/dur in s, dx = seitliche Drift in % der Baumbreite, r = Endrotation.
const LEAVES = [
  { x: 10, y: 62, s: 18, delay: 1.3, dur: 2.8, dx: -14, r: -220, c: "#e08a1e" },
  { x: 30, y: 74, s: 15, delay: 1.6, dur: 2.5, dx: 10, r: 260, c: "#f0b429" },
  { x: 4, y: 50, s: 16, delay: 1.95, dur: 2.6, dx: -12, r: 180, c: "#c8661a" },
  { x: 40, y: 72, s: 14, delay: 2.2, dur: 2.4, dx: 12, r: -200, c: "#e9a23b" },
  { x: 18, y: 70, s: 19, delay: 2.45, dur: 2.7, dx: -10, r: 240, c: "#d9771f" },
  { x: 2, y: 40, s: 13, delay: 2.7, dur: 2.3, dx: -16, r: -160, c: "#f2c14e" },
  { x: 25, y: 76, s: 15, delay: 3.0, dur: 2.2, dx: 6, r: 200, c: "#cf6f1c" },
];

/**
 * Läuft vor dem ersten Rendern und entscheidet, ob das Intro gespielt wird.
 * Setzt `intro-active` auf <html>, damit Overlay und pausierter Hero schon im
 * ersten Frame stimmen (kein Aufblitzen der Seite).
 */
export const INTRO_BOOT_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("${STORAGE_KEY}","1");d.classList.add("intro-active")}catch(e){}})();`;

export default function Intro({ title, skipLabel }: { title: string; skipLabel: string }) {
  const [state, setState] = useState<State>("wait");
  const autumn = useRef<HTMLImageElement>(null);
  const green = useRef<HTMLImageElement>(null);
  const timers = useRef<number[]>([]);
  // Einmal pro Instanz entscheiden (StrictMode ruft Effekte doppelt auf).
  const shouldPlay = useRef<boolean | null>(null);

  const leave = useCallback(() => {
    timers.current.forEach(clearTimeout);
    document.documentElement.classList.remove("intro-active");
    setState("leave");
    timers.current = [window.setTimeout(() => setState("done"), LEAVE_DURATION)];
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    // Bei clientseitiger Navigation zur Startseite läuft das Boot-Script nicht.
    shouldPlay.current ??= html.classList.contains("intro-active");
    if (!shouldPlay.current) {
      setState("done");
      return;
    }

    html.style.overflow = "hidden";
    let cancelled = false;
    const imgs = [autumn.current, green.current].filter(Boolean) as HTMLImageElement[];
    const loaded = Promise.all(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete) return resolve();
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
      ),
    );
    const timeout = new Promise<"timeout">((r) => setTimeout(() => r("timeout"), LOAD_TIMEOUT));

    Promise.race([loaded, timeout]).then((result) => {
      if (cancelled) return;
      if (result === "timeout") return leave();
      setState("play");
      timers.current.push(window.setTimeout(leave, LEAVE_AT));
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      timers.current.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
    };
  }, [leave]);

  useEffect(() => {
    if (state === "done") document.documentElement.style.overflow = "";
  }, [state]);

  if (state === "done") return null;

  return (
    <div
      className="intro"
      data-state={state}
      onClick={leave}
      style={{ "--pace": PACE } as React.CSSProperties}
    >
      <div className="intro-tree" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={autumn} src="/images/intro/tree-autumn.webp" alt="" className="intro-autumn" fetchPriority="high" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={green} src="/images/intro/tree-green.webp" alt="" className="intro-green" fetchPriority="high" />
        <span className="intro-glow" />
        {LEAVES.map((l, i) => (
          <span
            key={i}
            className="intro-leaf"
            style={
              {
                left: `${l.x}%`,
                top: `${l.y}%`,
                "--leaf-size": `${l.s}px`,
                "--leaf-delay": `${l.delay * PACE}s`,
                "--leaf-dur": `${l.dur * PACE}s`,
                "--leaf-dx": `${l.dx / 100}`,
                "--leaf-r": `${l.r}deg`,
                color: l.c,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2c3.6 3 6 6.6 6 10.4 0 3.4-2.4 6-6 6.6-3.6-.6-6-3.2-6-6.6C6 8.6 8.4 5 12 2Z"
              />
              <path d="M12 6v16" stroke="rgb(90 50 20 / .45)" strokeWidth="1" fill="none" />
            </svg>
          </span>
        ))}
      </div>

      <div className="intro-text" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="intro-logo" />
        <p className="display intro-title">{title}</p>
      </div>

      <button
        type="button"
        className="intro-skip"
        onClick={(e) => {
          e.stopPropagation();
          leave();
        }}
      >
        {skipLabel}
      </button>
    </div>
  );
}
