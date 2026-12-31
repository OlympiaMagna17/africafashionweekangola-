import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternativas, imagenCompartir } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageHero } from "@/components/ui/PageHero";
import { MediaPartnersList } from "@/components/sections/MediaPartnersList";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "media" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    alternates: alternativas(locale, "/media-partners"),
    openGraph: {
      title: t("pageTitle"),
      description: t("pageDescription"),
      locale: locale === "pt" ? "pt_AO" : locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: imagenCompartir(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: t("pageTitle"),
      description: t("pageDescription"),
      images: imagenCompartir(locale),
    },
  };
}

export default async function MediaPartnersPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "media" });

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label={t("hero.label")} title={t("hero.title")} subtitle={t("hero.subtitle")} />
        <MediaPartnersList locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
