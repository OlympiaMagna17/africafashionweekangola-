/** El guion y la barra se quedan al final de la línea, nunca al principio. */
export function keepSeparators(text: string): string {
  return text.replace(/ ([–/])/g, "\u00a0$1");
}
