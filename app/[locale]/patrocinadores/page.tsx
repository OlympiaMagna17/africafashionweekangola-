import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { imagenCompartir } from "@/lib/seo";
import { InnerHeader } from "@/components/layout/InnerHeader";
import { SponsorsHero } from "@/components/sections/SponsorsHero";
import { SponsorsGrid } from "@/components/sections/SponsorsGrid";
import { Footer } from "@/components/sections/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sponsors" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    alternates: {
      languages: {
        pt: "/pt/patrocinadores",
        en: "/en/patrocinadores",
      },
    },
    openGraph: {
      title: t("pageTitle"),
      description: t("pageDescription"),
      locale: locale === "pt" ? "pt_AO" : "en_US",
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

export default async function PatrocinadoresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <InnerHeader />
      <main>
        <SponsorsHero />
        <SponsorsGrid locale={locale} />
      </main>
      <Footer />
    </>
  );
}
