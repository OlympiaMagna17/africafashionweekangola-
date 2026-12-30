import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

/** Cada pilar con su imagen (creadas para AFWA). La del centro es la más alta. */
const pillars = [
  { key: "creativity", image: "criatividade", height: 1132 },
  { key: "culture", image: "cultura", height: 1262 },
  { key: "sustainability", image: "sustentabilidade", height: 1387 },
  { key: "empowerment", image: "empoderamento", height: 1262 },
  { key: "philanthropy", image: "filantropia", height: 1132 },
] as const;

/** Los pilares, como cinco columnas alineadas abajo; una luz de pasarela las recorre. */
export async function Valores({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "valores" });

  return (
    <section id="valores" className="band on-slate">
      <div className="wrap">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="display t-title">{t("title")}</h2>
          <p className="display t-sub italic text-gold mt-4 lg:mt-5">{t("label")}</p>
        </div>
        <ul className="pillars-list">
          {pillars.map(({ key, image, height }, i) => (
            <li key={key} style={{ "--i": i } as CSSProperties}>
              <div className="pillar">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/pilares/${image}.webp`} width={640} height={height} alt={t(`${key}.alt`)} loading="lazy" decoding="async" />
              </div>
              <div className="pillar-text">
                <h3 className="display t-sub">{t(`${key}.title`)}</h3>
                <p>{t(`${key}.description`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
