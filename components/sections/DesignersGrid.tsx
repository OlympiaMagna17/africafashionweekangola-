import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import type { Designer } from "@/lib/content/designers";
import { designers, team } from "@/lib/content/participants";
import { DesignerFeature } from "@/components/ui/DesignerFeature";
import { InviteStrip } from "@/components/ui/InviteStrip";
import { Link } from "@/lib/i18n/navigation";

function NameIndex({ people }: { people: Designer[] }) {
  return (
    <ul className="flex flex-wrap gap-x-9 lg:gap-x-12 gap-y-2">
      {people.map(({ id, name }) => (
        <li key={id}>
          <a href={`#${id}`} className="link display inline-flex items-center min-h-11 text-[clamp(1.5rem,2.4vw,2.2rem)]">
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export async function DesignersGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers" });
  const tHero = await getTranslations({ locale, namespace: "hero" });
  const labels = {
    collection: t("feature.collection"),
    honours: t("feature.honours"),
    readMore: t("feature.readMore"),
  };
  const features = (people: Designer[]) =>
    people.map((person, index) => (
      <DesignerFeature
        key={person.id}
        designer={person}
        locale={locale}
        photoRight={index % 2 === 1}
        labels={labels}
      />
    ));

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
            <p className="rubric mt-12 mb-5">{t("team.title")}</p>
            <NameIndex people={team} />
          </nav>
        </div>
      </section>

      {features(designers)}

      {/* Belleza y música */}
      <section className="py-20 lg:py-28 bg-dark text-off-white">
        <div className="wrap">
          <p className="rubric">{t("team.label")}</p>
          <h2 className="display t-2">{t("team.title")}</h2>
          <p className="display t-3 italic text-gold mt-5">{t("team.text")}</p>
        </div>
      </section>

      {features(team)}

      {/* Más nombres y candidaturas */}
      <InviteStrip title={t("more.title")}>
        <Link href="/contacto" locale={locale} className="link inline-flex items-center min-h-11">
          {t("more.cta")}
        </Link>
      </InviteStrip>
    </>
  );
}
