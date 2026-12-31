import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { mediaPartners, spaces, type MediaPartner } from "@/lib/content/media-partners";
import { InviteStrip } from "@/components/ui/InviteStrip";
import { Scene } from "@/components/ui/Scene";
import { Link } from "@/lib/i18n/navigation";

/** Un medio: su logo, qué es, el nombre, lo que hace por el evento y dónde seguirlo. */
function MediaScene({ partner, locale }: { partner: MediaPartner; locale: Locale }) {
  const { name, kind, logo, contribution, url, instagram } = partner;
  const links = [
    url && { href: url, text: url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") },
    instagram && { href: `https://www.instagram.com/${instagram}/`, text: `@${instagram}` },
  ].filter((link) => !!link);

  return (
    <Scene
      background={logo?.background}
      figure={
        logo ? (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            unoptimized
            className={`w-full ${logo.compact ? "max-w-[min(66%,300px)] max-h-48" : "max-w-[460px] max-h-60"} h-auto object-contain ${logo.background ? "" : "mix-blend-multiply"}`}
          />
        ) : (
          <p aria-hidden="true" className="display italic t-title text-center lg:py-8">
            {name}
          </p>
        )
      }
    >
      <p className="text-lg lg:text-xl">{kind[locale]}</p>
      <h2 className="display t-title mt-2">{name}</h2>
      {contribution && <p className="text-lg lg:text-xl leading-relaxed mt-4">{contribution[locale]}</p>}
      {links.length > 0 && (
        <p className="mt-6 flex flex-wrap gap-x-8">
          {links.map(({ href, text }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center min-h-11">
              {text}
            </a>
          ))}
        </p>
      )}
    </Scene>
  );
}

/** Una frase centrada, con el nombre del evento en rojo. */
async function Phrase({ id, locale }: { id: "intro" | "invitation"; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "media" });
  return (
    <p className="display t-quote max-w-[26em] mx-auto mb-14 lg:mb-20 text-center">
      {t.rich(id, {
        event: (name) => <span className="text-red lg:whitespace-nowrap">{name}</span>,
      })}
    </p>
  );
}

/**
 * Misma composición que Patrocinadores y Parcerias, con una escena por medio. Primero, las gracias y
 * los medios confirmados; después, la invitación, con el sitio que tendría cada uno de los que faltan.
 */
export async function MediaPartnersList({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "media" });
  const open = spaces.filter((space) => !mediaPartners.some((partner) => partner.space === space));

  return (
    <>
      <section className="band bg-white-pure">
        <div className="wrap space-y-24 lg:space-y-36">
          {mediaPartners.length > 0 && (
            <div>
              <Phrase id="intro" locale={locale} />
              <ul className="space-y-20 lg:space-y-32">
                {mediaPartners.map((partner) => (
                  <MediaScene key={partner.id} partner={partner} locale={locale} />
                ))}
              </ul>
            </div>
          )}
          {open.length > 0 && (
            <div>
              <Phrase id="invitation" locale={locale} />
              <ul className="space-y-20 lg:space-y-32">
                {open.map((space) => (
                  <Scene
                    key={space}
                    figure={<p className="display italic t-quote text-center lg:py-16">{t(`spaces.${space}.figure`)}</p>}
                  >
                    <h2 className="display t-title">{t(`spaces.${space}.name`)}</h2>
                    <p className="text-lg lg:text-xl leading-relaxed mt-4">{t(`spaces.${space}.text`)}</p>
                  </Scene>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <InviteStrip title={t("invite.title")}>
        <Link href="/contacto" locale={locale} className="link inline-flex items-center min-h-11">
          {t("invite.cta")}
        </Link>
      </InviteStrip>
    </>
  );
}
