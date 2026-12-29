import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

const values = ["creativity", "culture", "sustainability", "empowerment", "philanthropy"] as const;

/** Los pilares, como el sumario de una revista: título grande y su texto al lado. */
export async function Valores({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "valores" });

  return (
    <section id="valores" className="band bg-white-pure">
      <div className="wrap">
        <div className="text-center mb-14 lg:mb-20">
          <h2 className="display t-2">{t("title")}</h2>
          <p className="display t-3 italic text-red mt-4 lg:mt-5">{t("label")}</p>
        </div>
        <ul className="border-b border-dark/25">
          {values.map((key) => (
            <li
              key={key}
              className="grid lg:grid-cols-12 gap-y-3 lg:gap-x-16 items-baseline border-t border-dark/25 py-8 lg:py-11"
            >
              <h3 className="display italic font-normal text-[clamp(1.9rem,3.5vw,3.3rem)] lg:col-span-7">
                {t(`${key}.title`)}
              </h3>
              <p className="lg:col-span-5">{t(`${key}.description`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
