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
  /** Logo entero, sin márgenes; mientras no llegue, el recuadro lleva el nombre. Si va sobre un color, transparente y con su color en background: llena el recuadro. Con compact, más pequeño: para los logos altos, que si no pesan más que los demás. */
  logo?: { src: string; width: number; height: number; background?: string; compact?: boolean };
  /** Lo que hace por el evento, en una línea; si aún no se sabe, se deja sin poner. */
  contribution?: Localized;
  url?: string;
  /** Usuario de Instagram, sin la arroba. */
  instagram?: string;
}

// Solo medios que hayan aceptado, en el orden en que salen. Primero los digitales, con Platina Line la primera; detrás, las televisiones, con TPA la primera.
export const mediaPartners: MediaPartner[] = [
  {
    id: "platina-line",
    name: "Platina Line",
    space: "digital",
    kind: { pt: "Portal digital", en: "Online portal", fr: "Portail en ligne" },
    logo: { src: "/media-partners/platina-line.webp", width: 1098, height: 141 },
    url: "https://platinaline.com/",
    instagram: "platinaline",
  },
  {
    id: "radar-kianda",
    name: "Radar Kianda",
    space: "digital",
    kind: {
      pt: "Portal de informação e entretenimento",
      en: "News and entertainment portal",
      fr: "Portail d'information et de divertissement",
    },
    logo: { src: "/media-partners/radar-kianda.svg", width: 91, height: 26 },
    url: "https://radarkianda.com/",
    instagram: "radarkianda",
  },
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
    instagram: "chocolate.lifestyle.oficial",
  },
  {
    // Sin web: el dominio que daban en Facebook, eleganceangola.com, no está registrado (31-dic-2026).
    id: "elegance-angola",
    name: "Elegance Angola",
    space: "digital",
    kind: { pt: "Mídia digital", en: "Digital media", fr: "Média numérique" },
    instagram: "elegance.angola",
  },
  {
    // Sin web: el dominio que nos dieron, figurasenegocios.co.ao, no existe en internet (31-dic-2026).
    id: "figuras-negocios",
    name: "Figuras & Negócios",
    space: "digital",
    kind: { pt: "Mídia digital", en: "Digital media", fr: "Média numérique" },
    logo: { src: "/media-partners/figuras-negocios.webp", width: 600, height: 600, compact: true },
  },
  {
    id: "tpa",
    name: "TPA",
    space: "tv",
    kind: { pt: "Televisão Pública de Angola", en: "Angola's public television", fr: "Télévision publique d'Angola" },
    logo: { src: "/media-partners/tpa.webp", width: 900, height: 374, compact: true },
    url: "https://tpaonline.ao/",
    instagram: "tpaonline",
  },
  {
    // Logo y redes, los de su web oficial (31-dic-2026). El Instagram zapaminhatvmz es el de Moçambique.
    id: "zap",
    name: "ZAP",
    space: "tv",
    kind: { pt: "Televisão por satélite", en: "Satellite television", fr: "Télévision par satellite" },
    logo: { src: "/media-partners/zap.svg", width: 138, height: 73, compact: true },
    url: "https://www.zap.co.ao/",
    instagram: "zapaminhatv",
  },
  {
    // redegirassol.com no responde (31-dic-2026): mientras, el portal de noticias del grupo, que enlaza este Instagram.
    id: "tv-girassol",
    name: "TV Girassol",
    space: "tv",
    kind: { pt: "Canal de televisão", en: "Television channel", fr: "Chaîne de télévision" },
    logo: { src: "/media-partners/tv-girassol.webp", width: 647, height: 654, compact: true },
    url: "https://www.giranoticias.com/",
    instagram: "redegirassolangola",
  },
];
