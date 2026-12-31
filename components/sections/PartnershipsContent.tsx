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
import { Scene } from "@/components/ui/Scene";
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

/** Una marca confirmada: su logo, a qué grupo pertenece, el nombre y, si tiene ficha, lo que aporta. */
function PartnerScene({ partner, label, locale }: { partner: Partner; label: string; locale: Locale }) {
  const { name, image, wide, profile } = partner;
  const size = wide ? "w-full max-w-[440px] mix-blend-multiply brightness-[1.02]" : "w-40 lg:w-60";
  return (
    <Scene
      figure={image && <Image src={image} alt="" width={240} height={240} unoptimized className={`h-auto ${size}`} />}
    >
      <p className="text-lg lg:text-xl">{label}</p>
      <h2 className="display t-title mt-2">{name}</h2>
      {profile && (
        <>
          <p className="text-lg lg:text-xl leading-relaxed mt-4">{profile.role[locale]}</p>
          <p className="display italic t-sub mt-6">{profile.contribution[locale]}</p>
          <p className="mt-6">
            <a href={profile.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center min-h-11">
              {profile.url.replace("https://", "")}
            </a>
          </p>
        </>
      )}
    </Scene>
  );
}

/** Misma composición que la página de Patrocinadores: una escena por marca. */
export async function PartnershipsContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "partnerships" });
  const supporters = institutionalSupport.filter((partner) => partner.name);

  return (
    <>
      <section className="band bg-white-pure">
        <div className="wrap">
          <p className="text-center">
            <Link
              href="/contacto"
              locale={locale}
              className="display t-title italic inline-block text-red underline decoration-transparent decoration-1 underline-offset-[0.3em] hover:decoration-gold transition-colors duration-300"
            >
              {t("sections.partners.placeholder")}
            </Link>
          </p>
          <p className="text-lg lg:text-xl leading-relaxed text-center mt-4 lg:mt-5 mb-14 lg:mb-20">
            {t("sections.partners.description")}
          </p>
          <ul className="space-y-20 lg:space-y-32">
            {partners.map((partner) => (
              <PartnerScene key={partner.id} partner={partner} label={t("sections.partners.label")} locale={locale} />
            ))}
            {supporters.map((partner) => (
              <PartnerScene key={partner.id} partner={partner} label={t("sections.institutional.label")} locale={locale} />
            ))}
            {supporters.length === 0 && (
              <Scene figure={<p className="display italic t-quote text-center lg:py-16">{t("sections.institutional.emptyText")}</p>}>
                <h2 className="display t-title">{t("sections.institutional.label")}</h2>
                <p className="text-lg lg:text-xl leading-relaxed mt-4">{t("sections.institutional.description")}</p>
              </Scene>
            )}
            <Scene figure={<Flag code="ao" className="w-full max-w-[400px] h-auto" />}>
              <p className="text-lg lg:text-xl">{t("sections.hostCountry.label")}</p>
              <p className="display t-page text-red leading-none mt-2">{t("sections.hostCountry.name")}</p>
            </Scene>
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
