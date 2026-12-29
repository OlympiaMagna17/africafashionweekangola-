import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { sponsors } from "@/lib/content/sponsors";
import { SponsorCard } from "@/components/ui/SponsorCard";
import { Link } from "@/lib/i18n/navigation";
import { keepSeparators } from "@/lib/text";

const tiers = ["platinum", "gold", "silver"] as const;
const sectors = ["airlines", "hotels", "textile", "cosmetics", "technology", "luxury"] as const;

export async function SponsorsGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "sponsors" });
  const confirmed = sponsors.filter((sponsor) => sponsor.name);

  if (confirmed.length > 0) {
    return (
      <section className="band bg-white-pure">
        <div className="wrap">
          <p className="display t-quote mb-14 lg:mb-20">
            {t("intro.textBefore")}
            {t("intro.linkText")}
            {t("intro.textAfter")}
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {confirmed.map((sponsor) => (
              <SponsorCard key={sponsor.id} sponsor={sponsor} />
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Todavía sin patrocinadores confirmados: niveles, sectores e invitación.
  return (
    <>
      <section className="band bg-dark text-off-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-16 items-end">
            <h2 className="display t-2 lg:col-span-7">{keepSeparators(t("placeholder.title"))}</h2>
            <p className="text-lg lg:text-xl leading-relaxed lg:col-span-5">{t("placeholder.description")}</p>
          </div>
          <ul className="grid lg:grid-cols-3 border-y border-gold mt-14 lg:mt-20 py-6 lg:py-12 text-center">
            {tiers.map((tier) => (
              <li key={tier} className="display italic text-gold text-[clamp(3rem,6.4vw,6rem)] py-4">
                {t(`placeholder.tiers.${tier}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="rubric">{t("placeholder.sectors.title")}</h2>
          <ul className="grid lg:grid-cols-2 lg:gap-x-[72px]">
            {sectors.map((sector) => (
              <li
                key={sector}
                className="display text-[clamp(1.8rem,3.2vw,3rem)] py-5 lg:py-6 border-b border-dark/20"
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
