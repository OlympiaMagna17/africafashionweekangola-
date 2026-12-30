import type { Locale } from "@/i18n";

/** El guion y la barra se quedan al final de la línea, nunca al principio. */
export function keepSeparators(text: string): string {
  return text.replace(/ ([–/])/g, "\u00a0$1");
}

/** Una cita con las comillas de cada idioma. */
export function quoted(text: string, locale: Locale): string {
  if (locale === "en") return `“${text}”`;
  return locale === "fr" ? `«\u00a0${text}\u00a0»` : `«${text}»`;
}
