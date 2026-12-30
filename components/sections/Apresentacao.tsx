import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

export async function Apresentacao({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "apresentacao" });

  return (
    <section id="apresentacao" className="band">
      <div className="wrap">
        <p className="rubric">{t("label")}</p>
        <h2 className="display t-title mb-10 lg:mb-14">{t("title")}</h2>
        <div className="columns-text">
          <p className="dropcap">{t("paragraph1")}</p>
          <p>{t("paragraph2")}</p>
        </div>
      </div>
    </section>
  );
}
