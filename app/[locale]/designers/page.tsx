import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import { getTranslations } from "next-intl/server";
import { designers } from "@/lib/content/designers";
import { imagenCompartir } from "@/lib/seo";
import { InnerHeader } from "@/components/layout/InnerHeader";
import { DesignersHero } from "@/components/sections/DesignersHero";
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
      locale: locale === "pt" ? "pt_AO" : "en_US",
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
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <InnerHeader />
      <main>
        <DesignersHero />
        <DesignersGrid locale={locale as Locale} />
      </main>
      <Footer />
    </>
  );
}
