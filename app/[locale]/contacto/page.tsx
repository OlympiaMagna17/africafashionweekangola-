import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { imagenCompartir } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageHero } from "@/components/ui/PageHero";
import { ContactContent } from "@/components/sections/ContactContent";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    alternates: {
      languages: {
        pt: "/pt/contacto",
        en: "/en/contacto",
        fr: "/fr/contacto",
      },
    },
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

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label={t("hero.label")} title={t("hero.title")} />
        <ContactContent locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
