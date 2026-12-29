import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import type { Designer } from "@/lib/content/designers";
import { DesignerFeature } from "@/components/ui/DesignerFeature";
import { InviteStrip } from "@/components/ui/InviteStrip";
import { Link } from "@/lib/i18n/navigation";

/** Las fichas de un grupo, con la foto a un lado y a otro, y el aviso de más nombres. */
export async function Features({ people, locale }: { people: Designer[]; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers" });
  const labels = {
    collection: t("feature.collection"),
    honours: t("feature.honours"),
    readMore: t("feature.readMore"),
  };

  return (
    <>
      {people.map((person, index) => (
        <DesignerFeature
          key={person.id}
          designer={person}
          locale={locale}
          photoRight={index % 2 === 1}
          labels={labels}
        />
      ))}
      <InviteStrip title={t("more.title")}>
        <Link href="/contacto" locale={locale} className="link inline-flex items-center min-h-11">
          {t("more.cta")}
        </Link>
      </InviteStrip>
    </>
  );
}
