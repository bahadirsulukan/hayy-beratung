"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { signIn, signInWithGoogle } from "../actions";
import type { ActionState } from "@/lib/admin";

export default function LoginForm({ notice }: { notice?: string }) {
  const [state, formAction] = useActionState<ActionState, FormData>(
    signIn,
    undefined,
  );

  // Die Meldung kommt über ?error= in der Adresse. Nach dem ersten Anzeigen
  // wird der Parameter entfernt, damit ein Neuladen eine saubere Seite zeigt.
  // Die Meldung selbst bleibt bis dahin sichtbar.
  useEffect(() => {
    if (window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-3xl border border-ink/10 bg-white p-8">
        <h1 className="display text-3xl text-ink">Yönetim</h1>
        <p className="mt-2 text-[14.5px] text-muted">
          Randevu ve talepleri görmek için giriş yapın.
        </p>

        {notice && (
          <p
            role="alert"
            className="mt-5 rounded-2xl bg-warm-sand p-3.5 text-[14px] text-ink/80"
          >
            {notice}
          </p>
        )}

        {/* Hauptweg: Google. Einmal angemeldet, bleibt die Session bestehen. */}
        <form action={signInWithGoogle} className="mt-7">
          <GoogleButton />
        </form>

        <div className="my-6 flex items-center gap-3 text-[12.5px] text-muted">
          <span className="h-px flex-1 bg-ink/10" />
          veya e-posta ile
          <span className="h-px flex-1 bg-ink/10" />
        </div>

        <form action={formAction}>
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="email"
                className="block text-[14px] font-medium text-ink"
              >
                E-posta
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="username"
                className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink focus:border-hayy-blue focus:ring-2 focus:ring-hayy-blue/25 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[14px] font-medium text-ink"
              >
                Şifre
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink focus:border-hayy-blue focus:ring-2 focus:ring-hayy-blue/25 focus:outline-none"
              />
            </div>
          </div>

          {state?.error && (
            <p
              role="alert"
              className="mt-5 rounded-2xl bg-warm-sand p-3.5 text-[14px] text-ink/80"
            >
              {state.error}
            </p>
          )}

          <SubmitButton />
        </form>
      </div>
    </main>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-6 w-full rounded-full border border-ink/20 px-7 py-3 text-[15px] font-semibold text-ink/80 transition-colors hover:border-ink/40 disabled:opacity-60"
    >
      {pending ? "Giriş yapılıyor…" : "Giriş yap"}
    </button>
  );
}

/** Offizielles „G“, auf weißem Kreis, damit es auf Blau lesbar bleibt. */
function GoogleLogo() {
  return (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
      <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden>
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
      </svg>
    </span>
  );
}

function GoogleButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center gap-3 rounded-full bg-hayy-blue px-7 py-3.5 text-[15px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:opacity-60"
    >
      <GoogleLogo />
      {pending ? "Google'a yönlendiriliyor…" : "Google ile giriş yap"}
    </button>
  );
}
