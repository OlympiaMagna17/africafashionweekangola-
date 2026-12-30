import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { quoted } from "@/lib/text";
import { Link } from "@/lib/i18n/navigation";
import { BigNumbers } from "@/components/ui/BigNumbers";
import { VictoriaPortrait } from "@/components/ui/VictoriaPortrait";
import { VictoriaSign } from "@/components/ui/VictoriaSign";

const pillars = ["excellence", "authenticity", "empowerment"] as const;
const views = ["challenges", "opportunities"] as const;

export async function VictoriaContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "victoria" });

  return (
    <main>
      {/* Apertura */}
      <section className="pt-10 lg:pt-14 pb-20 lg:pb-28">
        <div className="wrap">
          <p className="rubric">{t("hero.label")}</p>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-end">
            <div className="lg:col-span-7">
              <h1 className="display text-red t-page leading-[0.96]">{t("hero.title")}</h1>
              <p className="text-lg lg:text-xl leading-relaxed mt-8 lg:mt-12 max-w-[46ch]">
                {t("hero.description")}
              </p>
            </div>
            <div className="lg:col-span-5">
              <VictoriaPortrait alt={t("hero.title")} priority />
            </div>
          </div>
        </div>
      </section>

      <Quote text={quoted(t("quote1"), locale)} author={t("hero.title")} className="on-slate" />

      <section className="band">
        <div className="wrap">
          <p className="rubric">{t("visionary.label")}</p>
          <h2 className="display t-title mb-10 lg:mb-14">{t("visionary.title")}</h2>
          <div className="columns-text">
            <p className="dropcap">{t("visionary.paragraph1")}</p>
            <p>{t("visionary.paragraph2")}</p>
          </div>
        </div>
      </section>

      <section className="band on-slate">
        <div className="wrap">
          <p className="rubric">{t("legacy.label")}</p>
          <h2 className="display t-title mb-12 lg:mb-16">{t("legacy.title")}</h2>
          <div className="text-gold">
            <BigNumbers
              items={[
                { value: "24", label: t("legacy.stats.editions") },
                { value: "20+", label: t("legacy.stats.experience") },
                { value: "3", label: t("legacy.stats.events") },
              ]}
            />
          </div>
          <p className="mt-12 lg:mt-16 text-lg lg:text-xl leading-relaxed max-w-[62ch]">{t("legacy.description")}</p>
        </div>
      </section>

      <Quote text={quoted(t("quote2"), locale)} author={t("hero.title")} className="bg-red text-white" />

      <section className="band bg-white-pure">
        <div className="wrap">
          <p className="rubric">{t("impact.label")}</p>
          <h2 className="display t-title mb-10 lg:mb-14">{t("impact.title")}</h2>
          <div className="columns-text">
            <p className="dropcap">{t("impact.paragraph1")}</p>
            <p>{t("impact.paragraph2")}</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="rubric">{t("philosophy.label")}</p>
          <div className="grid lg:grid-cols-2 gap-y-8 lg:gap-x-[72px]">
            <h2 className="display t-title">{t("philosophy.title")}</h2>
            <p>{t("philosophy.description")}</p>
          </div>
          <ul className="grid lg:grid-cols-3 gap-y-10 gap-x-12 mt-14 lg:mt-20">
            {pillars.map((key) => (
              <li key={key}>
                <h3 className="display t-sub mb-3 lg:mb-4">{t(`philosophy.${key}.title`)}</h3>
                <p>{t(`philosophy.${key}.description`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band on-slate">
        <div className="wrap">
          <p className="rubric">{t("perspectives.label")}</p>
          <h2 className="display t-title mb-12 lg:mb-16">{t("perspectives.title")}</h2>
          <div className="grid lg:grid-cols-2 gap-y-12 lg:gap-x-[72px]">
            {views.map((key) => (
              <div key={key}>
                <h3 className="display t-sub text-gold mb-4">{t(`perspectives.${key}.title`)}</h3>
                <p>{t(`perspectives.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="rubric">{t("future.label")}</p>
          <h2 className="display t-title">{t("future.title")}</h2>
          <blockquote className="display t-quote text-red max-w-[34em] mx-auto my-10 lg:my-14 text-center">{quoted(t("future.quote"), locale)}</blockquote>
          <div className="columns-text">
            <p>{t("future.paragraph1")}</p>
            <p>{t("future.paragraph2")}</p>
          </div>
        </div>
      </section>

      {/* Invitación */}
      <section className="band bg-white-pure text-center">
        <div className="wrap">
          <VictoriaSign onLight className="text-[length:var(--fs-title)]" />
          <p className="display t-quote max-w-[34ch] mx-auto mt-12 lg:mt-16 mb-10">{t("cta.invitation")}</p>
          <Link href="/" locale={locale} className="btn">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </main>
  );
}

function Quote({ text, author, className }: { text: string; author: string; className: string }) {
  return (
    <section className={`band ${className}`}>
      <figure className="wrap text-center">
        <blockquote className="display t-quote max-w-[30em] mx-auto">{text}</blockquote>
        <figcaption className="mt-8 text-lg">{author}</figcaption>
      </figure>
    </section>
  );
}
