export interface Designer {
  id: string;
  name?: string;
  country?: string;
  specialty?: string;
  bio?: string;
  image?: string;
}

export const designersContent = {
  hero: {
    label: "AFWA 2026",
    title: "Designers",
    subtitle: "Conheça os visionários que estão redefinindo a moda africana contemporânea",
  },
  intro: {
    textBefore: "Uma selecção curada de 20 designers excepcionais que vão participar do ",
    linkText: "África Fashion Week Angola 2026",
    textAfter: ". Cada um traz uma perspectiva única, fundindo tradição ancestral com inovação contemporânea.",
  },
};

// 20 slots vacíos para los designers
export const designers: Designer[] = Array.from({ length: 20 }, (_, i) => ({
  id: `designer-${String(i + 1).padStart(2, "0")}`,
}));
