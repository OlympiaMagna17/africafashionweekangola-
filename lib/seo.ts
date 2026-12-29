import type { Locale } from "@/i18n";

const alt = {
  portada: "Africa Fashion Week Angola 2027",
  victoria: "Victória Garcia, Africa Fashion Week Angola 2027",
};

// Tarjeta que sale al compartir un enlace, con la fecha en cada idioma: la
// portada de revista en toda la web y el retrato de Victória en su página. Al
// cambiarla hay que darle otro nombre: las imágenes se guardan un año en caché.
export function imagenCompartir(locale: Locale | string, tarjeta: keyof typeof alt = "portada") {
  return [
    {
      url: `/compartir/${tarjeta}-2027-${locale}.jpg`,
      width: 1200,
      height: 630,
      alt: alt[tarjeta],
    },
  ];
}
