import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

const alt = {
  portada: "Africa Fashion Week Angola 2027",
  victoria: "Victória Garcia, Africa Fashion Week Angola 2027",
};

const archivo = {
  portada: "portada-nana-2027",
  victoria: "victoria-2027",
};

// Tarjeta que sale al compartir un enlace, con la fecha en cada idioma: la
// portada de revista en toda la web y el retrato de Victória en su página. Al
// cambiarla hay que darle otro nombre: las imágenes se guardan un año en caché.
export function imagenCompartir(locale: Locale | string, tarjeta: keyof typeof alt = "portada") {
  return [
    {
      url: `/compartir/${archivo[tarjeta]}-${locale}.jpg`,
      width: 1200,
      height: 630,
      alt: alt[tarjeta],
    },
  ];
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
    alternates: {
      canonical: `/${locale}`,
      languages: {
        pt: "/pt",
        en: "/en",
        fr: "/fr",
      },
    },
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
