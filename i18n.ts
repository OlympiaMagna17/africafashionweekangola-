import { getRequestConfig } from "next-intl/server";

export const locales = ["pt", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export default getRequestConfig(async ({ locale }) => {
  // Validate locale or use default
  const validLocale = locales.includes(locale as Locale)
    ? (locale as Locale)
    : defaultLocale;

  return {
    locale: validLocale,
    messages: (await import(`./messages/${validLocale}.json`)).default,
  };
});
