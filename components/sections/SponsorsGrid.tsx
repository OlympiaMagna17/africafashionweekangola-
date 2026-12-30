import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { sponsors } from "@/lib/content/sponsors";
import { SponsorFeature } from "@/components/ui/SponsorFeature";
import { Link } from "@/lib/i18n/navigation";
import { keepSeparators } from "@/lib/text";

/** En rojo dentro del agradecimiento; en francés lleva delante «l'». */
const eventName = "Africa Fashion Week Angola 2027";
const tiers = ["platinum", "gold", "silver"] as const;
const sectors = ["airlines", "hotels", "textile", "cosmetics", "technology", "luxury"] as const;

export async function SponsorsGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "sponsors" });

  // Con patrocinadores, el agradecimiento y sus logos; sin ninguno, los niveles.
  // Los sectores y la invitación cierran siempre la página.
  return (
    <>
      {sponsors.length > 0 ? (
        <section className="band bg-white-pure">
          <div className="wrap">
            <p className="display t-quote max-w-[26em] mx-auto mb-14 lg:mb-20 text-center">
              {t("intro.textBefore")}
              {t("intro.linkText").replace(eventName, "")}
              <span className="text-red lg:whitespace-nowrap">{eventName}</span>
              {t("intro.textAfter")}
            </p>
            <ul className="bg-off-white border border-dark/15">
              {sponsors.map((sponsor) => (
                <SponsorFeature key={sponsor.id} sponsor={sponsor} locale={locale} />
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="band on-slate">
          <div className="wrap">
            <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-16 items-end">
              <h2 className="display t-title lg:col-span-7">{keepSeparators(t("placeholder.title"))}</h2>
              <p className="text-lg lg:text-xl leading-relaxed lg:col-span-5">{t("placeholder.description")}</p>
            </div>
            <ul className="grid lg:grid-cols-3 border-y border-gold mt-14 lg:mt-20 py-6 lg:py-12 text-center">
              {tiers.map((tier) => (
                <li key={tier} className="display italic text-gold t-title py-4">
                  {t(`placeholder.tiers.${tier}`)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <h2 className="rubric">{t("placeholder.sectors.title")}</h2>
          <ul className="grid lg:grid-cols-2 lg:gap-x-[72px]">
            {sectors.map((sector) => (
              <li
                key={sector}
                className="display t-sub py-5 lg:py-6 border-b border-dark/20"
              >
                {t(`placeholder.sectors.${sector}`)}
              </li>
            ))}
          </ul>
          <Link href="/contacto" locale={locale} className="btn mt-14 lg:mt-20">
            {t("placeholder.cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
