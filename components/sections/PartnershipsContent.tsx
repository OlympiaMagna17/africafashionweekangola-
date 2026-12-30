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

/** Título y explicación, centrados, encima de cada lista. */
function SectionTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className="text-center mb-12 lg:mb-16">
      <h2 className="display t-title">{title}</h2>
      <p className="text-lg lg:text-xl leading-relaxed mt-4 lg:mt-5">{text}</p>
    </div>
  );
}

/** Una fila del panel, como las de Patrocinadores: lo grande a la izquierda y su texto a la derecha. */
function PanelRow({ children }: { children: ReactNode }) {
  return (
    <li className="grid lg:grid-cols-12 gap-y-6 lg:gap-x-16 items-center not-first:border-t-4 not-first:border-red px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
      {children}
    </li>
  );
}

/** Marca con ficha: el logo a la izquierda; nombre, papel y aportación a la derecha. */
function PartnerProfile({ partner, locale }: { partner: Partner; locale: Locale }) {
  const { name, image, profile } = partner;
  if (!name || !profile) return null;
  return (
    <div className="lg:col-span-12 grid lg:grid-cols-12 gap-y-8 lg:gap-x-16 items-center border-t border-dark/20 mt-6 lg:mt-8 pt-12 lg:pt-16">
      <div className="lg:col-span-6">
        {image && <Image src={image} alt="" width={240} height={240} unoptimized className="w-36 lg:w-52 h-auto" />}
      </div>
      <div className="lg:col-span-6">
        <h3 className="display t-title">{name}</h3>
        <p className="text-lg lg:text-xl mt-3">{profile.role[locale]}</p>
        <p className="display italic t-sub mt-6">{profile.contribution[locale]}</p>
        <p className="mt-6">
          <a href={profile.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center min-h-11">
            {profile.url.replace("https://", "")}
          </a>
        </p>
      </div>
    </div>
  );
}

/** Los confirmados, debajo del texto de su fila. Sin ninguno, no ocupa nada. */
function PartnerList({ list }: { list: Partner[] }) {
  const confirmed = list.filter((partner) => partner.name && !partner.profile);
  if (confirmed.length === 0) return null;
  return (
    <ul className="lg:col-span-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 lg:mt-10">
      {confirmed.map((partner) => (
        <SponsorCard key={partner.id} sponsor={partner} />
      ))}
    </ul>
  );
}

/** Misma composición que la página de Patrocinadores. */
export async function PartnershipsContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "partnerships" });
  const noSupport = !institutionalSupport.some((partner) => partner.name);

  return (
    <>
      <section className="band bg-white-pure">
        <div className="wrap">
          <p className="text-center mb-14 lg:mb-20">
            <Link
              href="/contacto"
              locale={locale}
              className="display t-title italic inline-block text-red underline decoration-transparent decoration-1 underline-offset-[0.3em] hover:decoration-gold transition-colors duration-300"
            >
              {t("sections.partners.placeholder")}
            </Link>
          </p>
          <ul className="bg-off-white border border-dark/15">
            <PanelRow>
              <h2 className="display t-title lg:col-span-6">{t("sections.partners.label")}</h2>
              <p className="text-lg lg:text-xl leading-relaxed lg:col-span-6">{t("sections.partners.description")}</p>
              {partners.map((partner) => (
                <PartnerProfile key={partner.id} partner={partner} locale={locale} />
              ))}
              <PartnerList list={partners} />
            </PanelRow>
            <PanelRow>
              <h2 className="display t-title lg:col-span-6">{t("sections.institutional.label")}</h2>
              <div className="lg:col-span-6">
                <p className="text-lg lg:text-xl leading-relaxed">{t("sections.institutional.description")}</p>
                {noSupport && <p className="display italic t-sub mt-4">{t("sections.institutional.emptyText")}</p>}
              </div>
              <PartnerList list={institutionalSupport} />
            </PanelRow>
            <PanelRow>
              <div className="lg:col-span-6">
                <Flag code="ao" className="w-full max-w-[400px] h-auto" />
              </div>
              <div className="lg:col-span-6">
                <p className="text-lg lg:text-xl">{t("sections.hostCountry.label")}</p>
                <p className="display t-page text-red leading-none mt-2">{t("sections.hostCountry.name")}</p>
              </div>
            </PanelRow>
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionTitle title={t("sections.countries.label")} text={t("sections.countries.description")} />
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-10 border-t border-dark/20">
            {africanCountries.map(({ id }) => (
              <li key={id} className="flex items-center gap-3 lg:gap-5 py-4 lg:py-5 border-b border-dark/20">
                <Flag code={id} className="w-9 lg:w-12 h-auto" />
                <span className="display t-name">{t(`countries.${id}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-white-pure">
        <div className="wrap">
          <SectionTitle title={t("sections.specialGuests.label")} text={t("sections.specialGuests.description")} />
          {/* Los países en una columna y las organizaciones en la otra */}
          <ul className="grid lg:grid-flow-col lg:grid-rows-3 lg:auto-cols-fr lg:gap-x-[72px]">
            {specialGuests.map(({ id, flag, type }) => (
              <li key={id} className="flex items-center gap-5 min-h-[88px] py-5 border-b border-dark/20">
                {flag ? <Flag code={id} className="w-14 lg:w-16 h-auto" /> : <span className="w-14 lg:w-16 shrink-0" />}
                <span className="display t-sub">{t(`guests.${id}`)}</span>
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
