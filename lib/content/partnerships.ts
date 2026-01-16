export interface Partner {
  id: string;
  name?: string;
  country?: string;
  image?: string;
}

export interface Country {
  id: string;
  name: string;
  flag: string; // emoji flag
}

export interface SpecialGuest {
  id: string;
  name: string;
  flag?: string;
  type: "country" | "organization";
}

export const partnershipsContent = {
  hero: {
    label: "AFWA 2026",
    title: "Parcerias / Apoios / Convidados",
    subtitle: "Parceiros estratégicos, apoios institucionais e países convidados que se unem para celebrar a excelência da moda africana",
  },
  sections: {
    partners: {
      label: "Parcerias",
      description: "Empresas e organizações que colaboram connosco para tornar o AFWA uma realidade.",
    },
    institutional: {
      label: "Apoios Institucionais",
      description: "Instituições que reconhecem e apoiam a importância da moda africana.",
    },
    hostCountry: {
      label: "País Anfitrião",
    },
    countries: {
      label: "Países Africanos Convidados",
      description: "Nações africanas representadas no AFWA 2026, celebrando a diversidade do continente.",
    },
    specialGuests: {
      label: "Convidados de Excepção",
      description: "Países e organizações internacionais que honram o evento com a sua presença.",
    },
  },
};

// 10 slots para Parcerias
export const partners: Partner[] = Array.from({ length: 10 }, (_, i) => ({
  id: `partner-${String(i + 1).padStart(2, "0")}`,
}));

// 5 slots para Apoios Institucionais
export const institutionalSupport: Partner[] = Array.from({ length: 5 }, (_, i) => ({
  id: `institutional-${String(i + 1).padStart(2, "0")}`,
}));

// Países africanos convidados (ordem alfabética)
export const africanCountries: Country[] = [
  { id: "za", name: "África do Sul", flag: "🇿🇦" },
  { id: "bw", name: "Botswana", flag: "🇧🇼" },
  { id: "cv", name: "Cabo Verde", flag: "🇨🇻" },
  { id: "ci", name: "Costa do Marfim", flag: "🇨🇮" },
  { id: "gh", name: "Gana", flag: "🇬🇭" },
  { id: "gw", name: "Guiné-Bissau", flag: "🇬🇼" },
  { id: "gq", name: "Guiné Equatorial", flag: "🇬🇶" },
  { id: "ls", name: "Lesotho", flag: "🇱🇸" },
  { id: "ml", name: "Mali", flag: "🇲🇱" },
  { id: "mu", name: "Maurícias", flag: "🇲🇺" },
  { id: "mz", name: "Moçambique", flag: "🇲🇿" },
  { id: "na", name: "Namíbia", flag: "🇳🇦" },
  { id: "ng", name: "Nigéria", flag: "🇳🇬" },
  { id: "cd", name: "R.D. Congo", flag: "🇨🇩" },
  { id: "st", name: "São Tomé e Príncipe", flag: "🇸🇹" },
  { id: "sn", name: "Senegal", flag: "🇸🇳" },
  { id: "sz", name: "Suazilândia", flag: "🇸🇿" },
  { id: "tz", name: "Tanzânia", flag: "🇹🇿" },
  { id: "zm", name: "Zâmbia", flag: "🇿🇲" },
  { id: "zw", name: "Zimbabwe", flag: "🇿🇼" },
];

// Convidados de excepção (países e organizações internacionais)
export const specialGuests: SpecialGuest[] = [
  { id: "br", name: "Brasil", flag: "🇧🇷", type: "country" },
  { id: "pt", name: "Portugal", flag: "🇵🇹", type: "country" },
  { id: "tl", name: "Timor-Leste", flag: "🇹🇱", type: "country" },
  { id: "un", name: "ONU", flag: "🇺🇳", type: "organization" },
  { id: "unesco", name: "UNESCO", type: "organization" },
];
