import type { Metadata } from "next";
import { EB_Garamond, Figtree } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { LOCALES, languageAlternates, localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { SITE_ORIGIN } from "@/lib/content";
import { jsonLdHtml, siteGraph } from "@/lib/structured-data";

const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Nur tr, de und en. Alles andere wird zur 404.
export const dynamicParams = false;

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: localizedHref(lang, "/"),
      languages: languageAlternates("/"),
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);

  return (
    <html
      lang={lang}
      // Das Intro-Boot-Script setzt vor der Hydration eine Klasse auf <html>.
      suppressHydrationWarning
      className={`${garamond.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(siteGraph(lang)) }} />
        <Navbar
          lang={lang}
          labels={{
            nav: d.nav,
            booking: d.common.booking,
            homeLabel: d.common.homeLabel,
            openMenu: d.common.openMenu,
            closeMenu: d.common.closeMenu,
            language: d.common.language,
          }}
        />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
        <CookieConsent lang={lang} t={d.cookies} />
      </body>
    </html>
  );
}
