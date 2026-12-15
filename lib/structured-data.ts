// Strukturierte Daten (schema.org, JSON-LD) für Suchmaschinen und KI-Assistenten.
// Alle Fakten kommen aus lib/content.ts und den Wörterbüchern, damit sie mit
// dem sichtbaren Text der Seite übereinstimmen.

import { BRAND, FOUNDER, LOCATIONS, OPENING_TIME, PEDAGOGUE, PRICING, ROUTES, SERVICE_IDS, SITE_ORIGIN } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import type { BlogPost } from "@/lib/blog";

const ID = {
  org: `${SITE_ORIGIN}/#organization`,
  site: `${SITE_ORIGIN}/#website`,
  founder: `${SITE_ORIGIN}/#serdar-kulcur`,
  pedagogue: `${SITE_ORIGIN}/#melek-atmaca-cakmak`,
  location: (key: string) => `${SITE_ORIGIN}/#praxis-${key}`,
};

/** Städte im Umkreis von etwa 30–40 km um die beiden Praxen. */
const AREA_SERVED: Record<string, string[]> = {
  dreieich: [
    "Dreieich",
    "Frankfurt am Main",
    "Offenbach am Main",
    "Darmstadt",
    "Hanau",
    "Langen",
    "Neu-Isenburg",
    "Rüsselsheim am Main",
  ],
  mannheim: ["Mannheim", "Heidelberg", "Ludwigshafen am Rhein", "Weinheim", "Viernheim", "Worms", "Speyer"],
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const [OPENS, CLOSES] = OPENING_TIME.split("-").map((t) => t.trim());

const abs = (path: string) => `${SITE_ORIGIN}${path}`;
const city = (name: string) => ({ "@type": "City", name });

/** Gesamtbild für jede Seite: Praxis, beide Standorte, Personen und Website. */
export function siteGraph(lang: Locale) {
  const d = getDictionary(lang);
  const prices = PRICING.map((p) => p.amount);

  // Dachorganisation ohne eigene Adresse; die Adressen tragen die Standorte.
  const organization = {
    "@type": "Organization",
    "@id": ID.org,
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: abs(localizedHref(lang, ROUTES.home)),
    description: d.meta.description,
    logo: abs("/logo.png"),
    image: [abs("/images/site/hero.jpg"), abs(FOUNDER.photo)],
    telephone: BRAND.phone,
    email: BRAND.email,
    sameAs: [BRAND.instagram],
    founder: { "@id": ID.founder },
    employee: [{ "@id": ID.founder }, { "@id": ID.pedagogue }],
    // Persönlich in Dreieich und Mannheim, online deutschlandweit.
    areaServed: [...Object.values(AREA_SERVED).flat().map(city), { "@type": "Country", name: "Deutschland" }],
    knowsLanguage: ["tr", "en"],
    location: LOCATIONS.map((l) => ({ "@id": ID.location(l.key) })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: d.services.eyebrow,
      itemListElement: SERVICE_IDS.map((id) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: d.services.items[id].title,
          description: d.services.items[id].text,
          provider: { "@id": ID.org },
        },
      })),
    },
  };

  const locations = LOCATIONS.map((l) => ({
    "@type": "ProfessionalService",
    "@id": ID.location(l.key),
    name: `${BRAND.name} ${l.city}`,
    parentOrganization: { "@id": ID.org },
    url: abs(localizedHref(lang, ROUTES.contact)),
    image: abs("/images/site/hero.jpg"),
    telephone: BRAND.phone,
    email: BRAND.email,
    priceRange: `${Math.min(...prices)}–${Math.max(...prices)} €`,
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: l.street,
      postalCode: l.zip.split(" ")[0],
      addressLocality: l.city,
      addressRegion: l.key === "mannheim" ? "Baden-Württemberg" : "Hessen",
      addressCountry: "DE",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapsQuery)}`,
    areaServed: AREA_SERVED[l.key].map(city),
    knowsLanguage: ["tr", "en"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: l.weekdays.map((n) => DAY_NAMES[n]),
      opens: OPENS,
      closes: CLOSES,
    },
  }));

  const founder = {
    "@type": "Person",
    "@id": ID.founder,
    name: FOUNDER.name,
    jobTitle: d.founder.role,
    image: abs(FOUNDER.photo),
    url: abs(localizedHref(lang, ROUTES.about)),
    worksFor: { "@id": ID.org },
    knowsLanguage: ["tr", "en"],
    memberOf: {
      "@type": "Organization",
      name: "Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und Psychologischer Berater (VFP)",
      url: "https://www.vfp.de",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "International Vision University" },
      { "@type": "CollegeOrUniversity", name: "İstanbul Üniversitesi" },
      { "@type": "CollegeOrUniversity", name: "Universitat Autònoma de Barcelona" },
    ],
  };

  const pedagogue = {
    "@type": "Person",
    "@id": ID.pedagogue,
    name: "Melek Atmaca Çakmak",
    jobTitle: d.about.pedagogue.role,
    image: abs(PEDAGOGUE.photo),
    url: PEDAGOGUE.website,
    sameAs: [PEDAGOGUE.website],
    worksFor: { "@id": ID.org },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Goethe-Universität Frankfurt am Main" },
  };

  const website = {
    "@type": "WebSite",
    "@id": ID.site,
    url: SITE_ORIGIN,
    name: BRAND.name,
    inLanguage: ["tr", "de", "en"],
    publisher: { "@id": ID.org },
  };

  return { "@context": "https://schema.org", "@graph": [organization, ...locations, founder, pedagogue, website] };
}

/** Artikelseite: verweist auf Praxis und Website aus siteGraph(). */
export function blogPostingLd(post: BlogPost) {
  const url = abs(localizedHref(post.lang, `${ROUTES.blog}/${post.slug}`));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: post.lang,
    image: post.image ? abs(post.image) : undefined,
    author: { "@id": ID.org },
    publisher: { "@id": ID.org },
    isPartOf: { "@id": ID.site },
  };
}

/** Sicher in ein <script> schreiben: "<" maskieren, damit kein HTML entsteht. */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
