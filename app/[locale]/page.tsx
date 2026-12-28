import type { Locale } from "@/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { DesignersInvite } from "@/components/sections/DesignersInvite";
import { DesignersTeaser } from "@/components/sections/DesignersTeaser";
import { Apresentacao } from "@/components/sections/Apresentacao";
import { Mission } from "@/components/sections/Mission";
import { Vision } from "@/components/sections/Vision";
import { Stats } from "@/components/sections/Stats";
import { Valores } from "@/components/sections/Valores";
import { Footer } from "@/components/sections/Footer";
import { SectionNav } from "@/components/ui/SectionNav";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <>
      <SiteHeader />
      <SectionNav />
      <main>
        <Hero />
        <DesignersTeaser locale={locale as Locale} />
        <DesignersInvite locale={locale as Locale} />
        <Apresentacao />
        <Mission />
        <Vision />
        <Stats />
        <Valores />
      </main>
      <Footer />
    </>
  );
}
