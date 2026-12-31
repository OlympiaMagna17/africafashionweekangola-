import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "@/i18n";

const tarjetas = {
  portada: {
    archivo: (locale: string) => `/compartir/vertical-2/${locale}/afwa2027.jpg`,
    width: 1080,
    height: 1350,
    alt: "Africa Fashion Week Angola 2027",
  },
  victoria: {
    archivo: (locale: string) => `/compartir/victoria-3/${locale}/afwa2027.jpg`,
    width: 1200,
    height: 630,
    alt: "Victória Garcia, Africa Fashion Week Angola 2027",
  },
};

// Imagen que sale al compartir un enlace, con la fecha en cada idioma: la
// portada de revista, vertical, en toda la web y el retrato de Victória en su
// página. Al cambiarla hay que darle otra dirección (se guardan un año en caché):
// el archivo se llama siempre afwa2027 y lo que cambia es la carpeta.
export function imagenCompartir(locale: Locale | string, tarjeta: keyof typeof tarjetas = "portada") {
  const { archivo, width, height, alt } = tarjetas[tarjeta];
  return [{ url: archivo(locale), width, height, alt }];
}

/** Dirección oficial de una página y sus versiones en los demás idiomas. */
export function alternativas(locale: Locale | string, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/pt${path}`,
    },
  };
}

/** Datos de la portada en un idioma; también los usa la dirección sin idioma. */
export async function metadatosPortada(locale: Locale | string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL("https://africafashionweekangola.com"),
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    alternates: alternativas(locale),
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `https://africafashionweekangola.com/${locale}`,
      siteName: "Africa Fashion Week Angola",
      locale: locale === "pt" ? "pt_AO" : locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: imagenCompartir(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: imagenCompartir(locale),
    },
  };
}
