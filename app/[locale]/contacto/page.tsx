import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { imagenCompartir } from "@/lib/seo";
import { InnerHeader } from "@/components/layout/InnerHeader";
import { ContactHero } from "@/components/sections/ContactHero";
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

export default function ContactPage() {
  return (
    <>
      <InnerHeader />
      <main>
        <ContactHero />
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
