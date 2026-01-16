export interface Sponsor {
  id: string;
  name?: string;
  country?: string;
  image?: string;
}

export const sponsorsContent = {
  hero: {
    label: "AFWA 2026",
    title: "Patrocinadores",
    subtitle: "As marcas visionárias que tornam possível a celebração da moda africana",
  },
  intro: {
    textBefore: "O nosso profundo agradecimento às marcas visionárias que acreditam e investem no ",
    linkText: "África Fashion Week Angola 2026",
    textAfter: ". A vossa confiança transforma sonhos em realidade e impulsiona o futuro da moda africana.",
  },
};

// 20 slots vacíos para los patrocinadores
export const sponsors: Sponsor[] = Array.from({ length: 20 }, (_, i) => ({
  id: `sponsor-${String(i + 1).padStart(2, "0")}`,
}));
