import type { Locale } from "@/i18n";
import { imagenCompartir } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { participants } from "@/lib/content/participants";
import { sponsors } from "@/lib/content/sponsors";

const { url, name, shortName, dates, socials } = siteConfig;
const EVENT = `${url}/#evento`;
const SITE = `${url}/#web`;
const AGENCY = `${url}/#victoria-models`;
const VICTORIA = `${url}/#victoria-garcia`;

const agency = { "@type": "Organization", "@id": AGENCY, name: "Victoria Models", founder: { "@id": VICTORIA } };

/** El evento, con fechas, lugar, participantes y patrocinadores: se actualiza solo con las listas de contenido. */
export function eventData(locale: Locale, description: string) {
  const page = `${url}/${locale}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": SITE, url, name, alternateName: shortName, inLanguage: ["pt", "en", "fr"] },
      agency,
      { "@type": "Person", "@id": VICTORIA, name: "Victória Garcia", url: `${page}/victoria` },
      {
        "@type": "Event",
        "@id": EVENT,
        name: `${name} ${dates.year}`,
        alternateName: `${shortName} ${dates.year}`,
        url: page,
        sameAs: [socials.instagram, socials.linkedin],
        description,
        image: imagenCompartir(locale).map((image) => `${url}${image.url}`),
        startDate: dates.start,
        endDate: dates.end,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: "Luanda",
          address: { "@type": "PostalAddress", addressLocality: "Luanda", addressCountry: "AO" },
        },
        // Como en la cabecera de la web: «Organização: Victoria Models».
        organizer: { ...agency, url: `${page}/victoria` },
        // AnaLoyd es una marca; los demás, personas.
        performer: participants.map((person) => ({
          "@type": person.id === "analoyd" ? "Organization" : "Person",
          name: person.name,
          description: person.role[locale],
        })),
        sponsor: sponsors.map((sponsor) => ({ "@type": "Organization", name: sponsor.name })),
      },
    ],
  };
}

export function victoriaData(locale: Locale, jobTitle: string, description: string) {
  const page = `${url}/${locale}/victoria`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: page,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": VICTORIA,
      name: "Victória Garcia",
      jobTitle,
      description,
      image: `${url}/victoria/victoria-garcia-4.webp`,
      url: page,
      worksFor: { ...agency, founder: undefined },
    },
  };
}
