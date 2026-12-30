import type { Locale } from "@/i18n";

export interface Sponsor {
  id: string;
  name: string;
  /** Logo entero, sobre fondo blanco. */
  logo: { src: string; width: number; height: number };
  /** Lo que aporta al evento, en una línea; si aún no se sabe, se deja sin poner. */
  contribution?: Record<Locale, string>;
}

export const sponsorsContent = {
  hero: {
    label: "AFWA 2027",
    title: "Patrocinadores",
    subtitle: "As marcas visionárias que tornam possível a celebração da moda africana",
  },
  intro: {
    textBefore: "O nosso profundo agradecimento às marcas visionárias que acreditam e investem no ",
    linkText: "África Fashion Week Angola 2027",
    textAfter: ". A vossa confiança transforma sonhos em realidade e impulsiona o futuro da moda africana.",
  },
};

// Patrocinadores confirmados, en el orden en que salen. Sin ninguno, la página
// enseña solo la invitación.
export const sponsors: Sponsor[] = [
  {
    id: "eal",
    name: "EAL – Edições de Angola",
    logo: { src: "/patrocinadores/eal-edicoes-de-angola.webp", width: 1400, height: 616 },
    contribution: {
      pt: "Cartazes e material gráfico do AFWA 2027",
      en: "Posters and graphic materials for AFWA 2027",
      fr: "Affiches et supports graphiques de l'AFWA 2027",
    },
  },
  {
    id: "hl-rent-a-car",
    name: "H&L Rent-a-Car",
    logo: { src: "/patrocinadores/hl-rent-a-car.webp", width: 962, height: 474 },
  },
];
