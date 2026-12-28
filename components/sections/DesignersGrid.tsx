import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { designers } from "@/lib/content/designers";
import { DesignerFeature } from "@/components/ui/DesignerFeature";
import { Link } from "@/lib/i18n/navigation";

export async function DesignersGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers" });
  const tHero = await getTranslations({ locale, namespace: "hero" });
  const labels = {
    collection: t("feature.collection"),
    honours: t("feature.honours"),
    readMore: t("feature.readMore"),
  };

  return (
    <>
      {/* Presentación e índice de nombres */}
      <section className="pt-20 md:pt-24 px-6 bg-off-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark leading-snug text-balance">
            {t("intro")}
          </p>
          <p className="font-sans text-sm md:text-base uppercase tracking-wide text-soft mt-6">
            {tHero("location")} <span className="text-gold" aria-hidden="true">·</span>{" "}
            <span className="whitespace-nowrap">{tHero("dates")}</span>
          </p>
          <nav aria-label={t("hero.title")} className="mt-12">
            <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4">
              {designers.map(({ id, name }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-block font-serif text-xl md:text-2xl text-dark border-b border-gold pb-1 hover:text-gold transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {designers.map((designer, index) => (
        <DesignerFeature
          key={designer.id}
          designer={designer}
          locale={locale}
          photoRight={index % 2 === 1}
          labels={labels}
        />
      ))}

      {/* Más nombres y candidaturas */}
      <section className="py-20 md:py-24 px-6 bg-white-pure">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-dark mb-5">{t("more.title")}</h2>
          <p className="font-sans text-base md:text-lg text-soft leading-relaxed mb-10">{t("more.text")}</p>
          <Link
            href="/contacto"
            locale={locale}
            className="inline-block border-2 border-gold text-dark hover:bg-gold transition-all duration-300 px-8 py-3.5 text-sm uppercase tracking-[0.15em] font-sans font-medium"
          >
            {t("more.cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
