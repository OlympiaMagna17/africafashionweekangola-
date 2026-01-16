import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Apresentacao } from "@/components/sections/Apresentacao";
import { Mission } from "@/components/sections/Mission";
import { Vision } from "@/components/sections/Vision";
import { Stats } from "@/components/sections/Stats";
import { Valores } from "@/components/sections/Valores";
import { Footer } from "@/components/sections/Footer";
import { SectionNav } from "@/components/ui/SectionNav";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <SectionNav />
      <main>
        <Hero />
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
