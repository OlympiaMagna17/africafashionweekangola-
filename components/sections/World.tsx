import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

/**
 * El mundo tejido con hilos dorados, todos los continentes por igual: llegan
 * profesionales de cualquiera de ellos. Proyección Equal Earth, que respeta el
 * tamaño real de cada uno. Encima, con el mismo encuadre, los hilos de luz que
 * los unen: se mueven dentro del propio SVG. Quien tiene desactivadas las
 * animaciones recibe la versión quieta. AFWA va en el punto exacto de Luanda, de
 * donde salen los hilos de África.
 */
export async function World({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "visao" });

  return (
    <section id="mundo" className="on-slate py-16 lg:py-20">
      <div className="wrap grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center max-lg:text-center">
        <h2 className="display text-[clamp(2.2rem,4vw,3.75rem)] lg:col-span-5">{t("world")}</h2>
        <div className="@container relative lg:col-span-7">
          <Image
            src="/mapa-mundo.svg"
            alt=""
            width={1400}
            height={643}
            unoptimized
            className="w-full h-auto opacity-75 [filter:saturate(.72)_brightness(1.32)]"
          />
          <picture>
            <source srcSet="/mapa-continentes-luz-quieto.svg" media="(prefers-reduced-motion: reduce)" />
            <Image src="/mapa-continentes-luz.svg" alt="" fill unoptimized />
          </picture>
          <span className="map-host" aria-hidden="true">
            <b>AFWA</b>
          </span>
        </div>
      </div>
    </section>
  );
}
