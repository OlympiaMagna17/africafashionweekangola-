import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n";
import { eventData } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { VictoriaBand } from "@/components/sections/VictoriaBand";
import { DesignersInvite } from "@/components/sections/DesignersInvite";
import { Apresentacao } from "@/components/sections/Apresentacao";
import { VisionMission } from "@/components/sections/VisionMission";
import { World } from "@/components/sections/World";
import { Valores } from "@/components/sections/Valores";
import { Footer } from "@/components/sections/Footer";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return (
    <>
      <JsonLd data={eventData(locale, t("description"))} />
      <SiteHeader />
      <main>
        <Hero locale={locale} />
        <Apresentacao locale={locale} />
        <World locale={locale} />
        <VictoriaBand locale={locale} />
        <VisionMission locale={locale} />
        <Valores locale={locale} />
        <DesignersInvite locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
