import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { designers } from "@/lib/content/participants";
import { imagenCompartir } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageHero } from "@/components/ui/PageHero";
import { DesignersGrid } from "@/components/sections/DesignersGrid";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "designers" });
  const names = new Intl.ListFormat(locale).format(designers.map(({ name }) => name));
  const description = t("pageDescription", { names });

  return {
    title: t("pageTitle"),
    description,
    alternates: {
      languages: {
        pt: "/pt/designers",
        en: "/en/designers",
      },
    },
    openGraph: {
      title: t("pageTitle"),
      description,
      locale: locale === "pt" ? "pt_AO" : locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: imagenCompartir(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: t("pageTitle"),
      description,
      images: imagenCompartir(locale),
    },
  };
}

export default async function DesignersPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "designers" });

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label={t("hero.label")} title={t("hero.title")} subtitle={t("hero.subtitle")} />
        <DesignersGrid locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
