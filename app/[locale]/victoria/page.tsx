import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternativas, imagenCompartir } from "@/lib/seo";
import { victoriaData } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import { VictoriaContent } from "@/components/sections/VictoriaContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "victoria" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    alternates: alternativas(locale, "/victoria"),
    openGraph: {
      title: t("pageTitle"),
      description: t("pageDescription"),
      locale: locale === "pt" ? "pt_AO" : locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: imagenCompartir(locale, "victoria"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("pageTitle"),
      description: t("pageDescription"),
      images: imagenCompartir(locale, "victoria"),
    },
  };
}

export default async function VictoriaPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "victoria" });

  return (
    <>
      <JsonLd data={victoriaData(locale, t("hero.label"), t("pageDescription"))} />
      <SiteHeader />
      <VictoriaContent locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
