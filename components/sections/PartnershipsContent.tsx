import type { ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import {
  partners,
  institutionalSupport,
  africanCountries,
  specialGuests,
  type Partner,
} from "@/lib/content/partnerships";
import { SponsorCard } from "@/components/ui/SponsorCard";
import { Link } from "@/lib/i18n/navigation";

function Flag({ code, className }: { code: string; className: string }) {
  return (
    <Image
      src={`/bandeiras/${code}.svg`}
      alt=""
      width={640}
      height={480}
      unoptimized
      className={`shrink-0 border border-dark/15 ${className}`}
    />
  );
}

function SectionTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid lg:grid-cols-2 gap-y-6 lg:gap-x-[72px] items-end mb-12 lg:mb-16">
      <h2 className="display t-2">{title}</h2>
      <p className="text-lg lg:text-xl leading-relaxed">{text}</p>
    </div>
  );
}

/** Los confirmados; mientras no haya ninguno, lo que se pase como `empty`. */
function PartnerList({ list, empty }: { list: Partner[]; empty: ReactNode }) {
  const confirmed = list.filter((partner) => partner.name);
  if (confirmed.length === 0) return <>{empty}</>;
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {confirmed.map((partner) => (
        <SponsorCard key={partner.id} sponsor={partner} />
      ))}
    </ul>
  );
}

export async function PartnershipsContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "partnerships" });

  return (
    <>
      <section className="band bg-dark text-off-white">
        <div className="wrap">
          <SectionTitle title={t("sections.partners.label")} text={t("sections.partners.description")} />
          <PartnerList
            list={partners}
            empty={
              <Link
                href="/contacto"
                locale={locale}
                className="display block border-y border-gold py-12 lg:py-20 text-center italic text-gold text-[clamp(2.3rem,6vw,5.75rem)] hover:bg-gold hover:text-ink transition-colors duration-300"
              >
                {t("sections.partners.placeholder")}
              </Link>
            }
          />
        </div>
      </section>

      <section className="band bg-white-pure">
        <div className="wrap">
          <SectionTitle title={t("sections.institutional.label")} text={t("sections.institutional.description")} />
          <PartnerList
            list={institutionalSupport}
            empty={
              <p className="display italic t-3 border-y border-gold py-10 text-center">
                {t("sections.institutional.emptyText")}
              </p>
            }
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="rubric">{t("sections.hostCountry.label")}</p>
          <p className="flex items-center gap-6 lg:gap-12 mb-20 lg:mb-28">
            <span className="display text-red text-[clamp(4rem,14vw,13rem)] leading-none">
              {t("sections.hostCountry.name")}
            </span>
            <Flag code="ao" className="w-[clamp(72px,14vw,200px)] h-auto" />
          </p>

          <SectionTitle title={t("sections.countries.label")} text={t("sections.countries.description")} />
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-10 border-t border-dark/20">
            {africanCountries.map(({ id }) => (
              <li key={id} className="flex items-center gap-3 lg:gap-5 py-4 lg:py-5 border-b border-dark/20">
                <Flag code={id} className="w-9 lg:w-12 h-auto" />
                <span className="display text-[clamp(1.1rem,1.8vw,1.6rem)] leading-tight">{t(`countries.${id}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-gold text-ink">
        <div className="wrap">
          <SectionTitle title={t("sections.specialGuests.label")} text={t("sections.specialGuests.description")} />
          <ul className="grid lg:grid-cols-2 lg:gap-x-[72px]">
            {specialGuests.map(({ id, flag, type }) => (
              <li key={id} className="flex items-center gap-5 py-5 border-b border-ink/40">
                {flag && <Flag code={id} className="w-14 lg:w-16 h-auto" />}
                <span className="display text-[clamp(1.8rem,3.2vw,3rem)]">{t(`guests.${id}`)}</span>
                {type === "organization" && (
                  <span className="ml-auto text-base">{t("sections.hostCountry.organization")}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
