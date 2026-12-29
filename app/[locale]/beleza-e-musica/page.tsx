import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { team } from "@/lib/content/participants";
import { imagenCompartir } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageHero } from "@/components/ui/PageHero";
import { NameIndex } from "@/components/ui/NameIndex";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "beauty" });
  const names = new Intl.ListFormat(locale).format(team.map(({ name }) => name));
  const title = t("pageTitle");
  const description = t("pageDescription", { names });
  const images = imagenCompartir(locale);

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/beleza-e-musica`,
      languages: {
        pt: "/pt/beleza-e-musica",
        en: "/en/beleza-e-musica",
        fr: "/fr/beleza-e-musica",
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

export default async function BeautyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "beauty" });

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label={t("hero.label")} title={t("hero.title")} subtitle={t("hero.subtitle")} long />
        <nav aria-label={t("hero.title")} className="py-12 lg:py-16 bg-dark text-off-white">
          <div className="wrap">
            <NameIndex people={team} />
          </div>
        </nav>
        <Features people={team} locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
