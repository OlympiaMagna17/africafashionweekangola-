import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { designers } from "@/lib/content/designers";
import { team } from "@/lib/content/team";
import { CoverRotator } from "@/components/ui/CoverRotator";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  // «27 a 30» en una línea, el mes en la otra y el año, última palabra, en rojo.
  const dates = t("dates").split(" ");
  const year = dates.pop();
  const lastDay = dates.findLastIndex((word) => /^\d/.test(word)) + 1;
  const covers = [...designers, ...team].map(({ id, name, role, photo }) => ({ id, name, role: role[locale], photo }));

  return (
    <section id="hero" className="cover">
      <h1 className="cover-mast">{t("logo")}</h1>

      <div className="wrap cover-body">
        <div className="cover-text">
          <h2 className="display cover-side">{t("title")}</h2>
          <p className="display t-3 italic mt-3 lg:mt-4">{t("theme")}</p>
        </div>
        <CoverRotator covers={covers} />
        <div className="cover-text text-right">
          <p className="display cover-side">
            {dates.slice(0, lastDay).join(" ")}
            <br />
            {dates.slice(lastDay).join(" ")} <span className="text-red">{year}</span>
          </p>
          <p className="mt-3 lg:mt-4 lg:text-xl">{t("location")}</p>
        </div>
      </div>

    </section>
  );
}
