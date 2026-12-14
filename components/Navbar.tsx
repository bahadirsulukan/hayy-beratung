"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { NAV_KEYS, ROUTES, type NavKey } from "@/lib/content";
import { LOCALES, localizedHref, type Locale } from "@/lib/i18n/config";

type Labels = {
  nav: Record<NavKey, string>;
  booking: string;
  homeLabel: string;
  openMenu: string;
  closeMenu: string;
  language: string;
};

/** Gleiche Seite in anderer Sprache: /tr/randevu -> /de/randevu */
function pathForLocale(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  parts[1] = target;
  return parts.join("/") || `/${target}`;
}

/** Bewusste Sprachwahl merken, damit proxy.ts sie beim nächsten Besuch nutzt. */
function rememberLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
}

function LanguageSwitch({
  lang,
  pathname,
  label,
  className = "",
  onPick,
}: {
  lang: Locale;
  pathname: string;
  label: string;
  className?: string;
  onPick?: () => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`items-center gap-0.5 rounded-full bg-warm-sand/80 p-0.5 ${className}`}
    >
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={pathForLocale(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            rememberLocale(l);
            onPick?.();
          }}
          className={`rounded-full px-2.5 py-1 text-[12px] font-semibold tracking-wide uppercase transition-colors ${
            l === lang
              ? "bg-white text-hayy-blue shadow-sm"
              : "text-ink/75 hover:text-ink"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar({ lang, labels }: { lang: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const bookingHref = localizedHref(lang, ROUTES.booking);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-cream/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-5 lg:px-8">
        <Link href={localizedHref(lang, ROUTES.home)} className="shrink-0" aria-label={labels.homeLabel}>
          <Image
            src="/logo.png"
            alt="HAYY Beratung"
            width={1006}
            height={494}
            priority
            className="h-12 w-auto lg:h-14"
          />
        </Link>

        <ul className="ml-auto hidden items-center gap-6 lg:flex">
          {NAV_KEYS.map((key) => {
            const href = localizedHref(lang, ROUTES[key]);
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={key}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap text-[14.5px] transition-colors ${
                    active ? "font-medium text-hayy-blue" : "text-ink/70 hover:text-hayy-blue"
                  }`}
                >
                  {labels.nav[key]}
                </Link>
              </li>
            );
          })}
        </ul>

        <LanguageSwitch
          lang={lang}
          pathname={pathname}
          label={labels.language}
          className="hidden lg:flex"
        />

        <Link
          href={bookingHref}
          className="hidden shrink-0 rounded-full bg-hayy-blue px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-cream transition-colors hover:bg-hayy-blue-deep active:translate-y-px lg:block"
        >
          {labels.booking}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          aria-expanded={open}
          className="ml-auto rounded-lg p-2 text-ink/70 transition-colors hover:bg-ink/5 lg:hidden"
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/8 bg-cream lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {NAV_KEYS.map((key) => {
              const href = localizedHref(lang, ROUTES[key]);
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-[15px] ${
                      active ? "font-medium text-hayy-blue" : "text-ink/75"
                    }`}
                  >
                    {labels.nav[key]}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2 pb-1">
              <Link
                href={bookingHref}
                onClick={() => setOpen(false)}
                className="block rounded-full bg-hayy-blue px-6 py-3 text-center text-[15px] font-semibold text-cream"
              >
                {labels.booking}
              </Link>
            </li>
            <li className="flex justify-center pt-3 pb-2">
              <LanguageSwitch
                lang={lang}
                pathname={pathname}
                label={labels.language}
                className="flex"
                onPick={() => setOpen(false)}
              />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
