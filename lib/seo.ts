import type { Locale } from "@/i18n";

// Tarjeta que sale al compartir un enlace, con la fecha en cada idioma. Al
// cambiarla hay que darle otro nombre: las imágenes se guardan un año en caché.
export function imagenCompartir(locale: Locale | string) {
  return [
    {
      url: `/compartir/afwa-2027-${locale}.jpg`,
      width: 1200,
      height: 630,
      alt: "Africa Fashion Week Angola 2027",
    },
  ];
}
