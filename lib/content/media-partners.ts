import type { Locale } from "@/i18n";

type Localized = Record<Locale, string>;

/** Los espacios de la página: el de un medio confirmado deja de ofrecerse. */
export const spaces = ["tv", "radio", "press", "digital"] as const;

export interface MediaPartner {
  id: string;
  name: string;
  /** Qué espacio ocupa. */
  space: (typeof spaces)[number];
  /** Cómo se presenta: canal de televisión, emisora, revista digital… */
  kind: Localized;
  /** Logo entero, sin márgenes. Si va sobre un color, transparente y con su color en background: llena el recuadro. */
  logo: { src: string; width: number; height: number; background?: string };
  /** Lo que hace por el evento, en una línea; si aún no se sabe, se deja sin poner. */
  contribution?: Localized;
  url?: string;
}

// Solo medios que hayan aceptado, en el orden en que salen.
export const mediaPartners: MediaPartner[] = [
  {
    id: "chocolate-lifestyle",
    name: "Chocolate Lifestyle",
    space: "digital",
    kind: {
      pt: "Revista digital de moda e lifestyle",
      en: "Digital fashion and lifestyle magazine",
      fr: "Magazine numérique de mode et d'art de vivre",
    },
    logo: { src: "/media-partners/chocolate-lifestyle-branco.webp", width: 824, height: 216, background: "#0B0E0E" },
    url: "https://chocolate.co.ao/",
  },
];
