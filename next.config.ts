import type { NextConfig } from "next";

const services = "/tr/danismanlik-alanlari";
const servicesEn = "/en/danismanlik-alanlari";

/**
 * Adressen der alten WordPress-Seite (bis Dezember 2026), damit Links aus
 * Google, Social Media und Lesezeichen nicht im 404 landen.
 * Seiten mit neuem Gegenstück: dauerhaft (308).
 */
const OLD_PAGES: [string, string][] = [
  ["/randevu-al", "/tr/randevu"],
  ["/randevu-talebiniz-alindi", "/tr/randevu"],
  ["/agb", "/tr/ucretler"],
  ["/gizlilik-politikasi", "/tr/datenschutz"],
  ["/im-notfall", "/tr"],
  ["/bireysel-danismanlik-ve-kocluk", `${services}#bireysel`],
  ["/cift-evlilik-ve-aile-danismanligi", `${services}#cift-aile`],
  ["/cocuk-ve-genc-danismanligi", `${services}#cocuk-genc`],
  ["/kayip-ve-yas-danismanligi", `${services}#yas`],
  ["/business-coaching", `${services}#business`],
  ["/hipnoz", `${services}#hipnoz`],
  ["/en/home", "/en"],
  ["/en/about-us", "/en/hakkimizda"],
  ["/en/contact-us", "/en/iletisim"],
  ["/en/book-an-appointment", "/en/randevu"],
  ["/en/privacy-policy", "/en/datenschutz"],
  ["/en/im-notfall-en", "/en"],
  ["/en/individual-counseling-and-coaching", `${servicesEn}#bireysel`],
  ["/en/marriage-and-family-counseling", `${servicesEn}#cift-aile`],
  ["/en/child-and-adolescent-counseling", `${servicesEn}#cocuk-genc`],
  ["/en/grief-and-loss-counseling", `${servicesEn}#yas`],
  ["/en/business-coaching-english", `${servicesEn}#business`],
  ["/en/hypnosis", `${servicesEn}#hipnoz`],
];

/** Blogartikel der alten Seite, jetzt unter /tr/blog/<slug>. */
const OLD_BLOG = [
  "bagimliliklar-nedenleri-ve-belirtileri",
  "bir-sansim-daha-olsaydi",
  "burn-out-nedir",
  "depresyondan-kurtulmanin-15-yolu",
  "enneagram",
  "ergenlikte-yasanan-sorunlar",
  "evlilik-terapisi",
  "evlilikte-gorulen-sorunlar",
  "eyvah-panik-atak",
  "gocmen-ailelerin-uyum-sorunlari",
  "hasenat-ve-salihat",
  "hayatimi-yeniden-yasayabilseydim-eger",
  "her-gencin-problemi-ergenlik",
  "iyiligin-iyilestirici-gucu",
  "iyilik-kalir",
  "kaygi-bozuklugu",
  "mutlu-bir-evlilik-icin-10-ipucu",
  "narsisizm-nedir",
  "narsistin-tepkisi",
  "nedir-bu-ergenlik",
  "zaman-mi-iyilestirir-yaptiklarimiz-mi",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...OLD_PAGES.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/blog", destination: "/tr/blog", permanent: true },
      { source: "/category/blog", destination: "/tr/blog", permanent: true },
      ...OLD_BLOG.map((slug) => ({ source: `/${slug}`, destination: `/tr/blog/${slug}`, permanent: true })),
      // WordPress-Archive und Hilfsseiten
      ...["category", "tag", "author", "elementor-hf", "en/elementor-hf"].map((p) => ({
        source: `/${p}/:path*`,
        destination: "/tr",
        permanent: false,
      })),
      { source: "/wp-admin/:path*", destination: "/tr", permanent: false },
      { source: "/wp-login.php", destination: "/tr", permanent: false },
    ];
  },
};

export default nextConfig;
