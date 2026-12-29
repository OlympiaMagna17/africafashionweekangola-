import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { designers } from "@/lib/content/participants";
import { NameIndex } from "@/components/ui/NameIndex";
import { Features } from "@/components/sections/Features";

export async function DesignersGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers" });
  const tHero = await getTranslations({ locale, namespace: "hero" });

  return (
    <>
      {/* Presentación e índice de nombres */}
      <section className="py-20 lg:py-28 bg-dark text-off-white">
        <div className="wrap">
          <p className="display text-[clamp(2rem,4.2vw,4rem)] max-w-[24ch]">{t("intro")}</p>
          <p className="mt-6">
            {tHero("location")}, {tHero("dates")}
          </p>
          <nav aria-label={t("hero.title")} className="mt-14 lg:mt-20">
            <NameIndex people={designers} />
          </nav>
        </div>
      </section>

      <Features people={designers} locale={locale} />
    </>
  );
}
