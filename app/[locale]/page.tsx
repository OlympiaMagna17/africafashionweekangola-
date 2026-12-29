import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n";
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

  return (
    <>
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
