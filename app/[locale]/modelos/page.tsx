import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { imagenCompartir } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageHero } from "@/components/ui/PageHero";
import { ModelsGrid } from "@/components/sections/ModelsGrid";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "models" });
  const title = t("pageTitle");
  const description = t("pageDescription");
  const images = imagenCompartir(locale);

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/modelos`,
      languages: {
        pt: "/pt/modelos",
        en: "/en/modelos",
        fr: "/fr/modelos",
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "pt" ? "pt_AO" : locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ModelsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "models" });

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label={t("hero.label")} title={t("hero.title")} subtitle={t("hero.subtitle")} />
        <ModelsGrid locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
