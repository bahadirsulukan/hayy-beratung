import { notFound } from "next/navigation";

// Fängt unbekannte Adressen unter /tr, /de und /en ab, damit die
// sprachabhängige 404-Seite (app/[lang]/not-found.tsx) mit Menü und
// Fußzeile erscheint statt der englischen Standardseite von Next.js.
export default function CatchAll() {
  notFound();
}

// Das Layout erlaubt nur bekannte Sprachen (dynamicParams = false). Hier
// muss jede Adresse durchkommen, sonst greift die Standard-404 von Next.js.
export const dynamicParams = true;
