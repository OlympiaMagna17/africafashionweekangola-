import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { quoted } from "@/lib/text";
import { Link } from "@/lib/i18n/navigation";
import { VictoriaPortrait } from "@/components/ui/VictoriaPortrait";

/** Quién organiza, en la portada. Los textos son los de su página. */
export async function VictoriaBand({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "victoria" });

  return (
    <section id="victoria" className="band bg-white-pure">
      <div className="wrap grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-center">
        <div className="lg:col-span-5">
          <VictoriaPortrait alt={t("hero.title")} />
        </div>
        <div className="lg:col-span-7">
          <h2 className="display t-title">{t("visionary.title")}</h2>
          <p className="display t-quote text-red mt-8 lg:mt-10">{quoted(t("quote1"), locale)}</p>
          <p className="mt-8 lg:mt-10 max-w-[62ch]">{t("visionary.paragraph1")}</p>
          <p className="display t-sub mt-8 lg:mt-10">{t("hero.title")}</p>
          <p className="mt-1">{t("hero.label")}</p>
          <Link href="/victoria" locale={locale} className="btn mt-8 lg:mt-10">
            {t("meet")}
          </Link>
        </div>
      </div>
    </section>
  );
}
