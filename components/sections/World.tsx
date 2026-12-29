import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

/**
 * El mundo tejido con hilos dorados, todos los continentes por igual: llegan
 * profesionales de cualquiera de ellos. Proyección Equal Earth, que respeta el
 * tamaño real de cada uno.
 */
export async function World({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "visao" });

  return (
    <section id="mundo" className="bg-dark text-off-white py-16 lg:py-20">
      <div className="wrap grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center max-lg:text-center">
        <h2 className="display text-[clamp(2.2rem,4vw,3.75rem)] lg:col-span-5">{t("world")}</h2>
        <Image
          src="/mapa-mundo.svg"
          alt=""
          width={1400}
          height={643}
          unoptimized
          className="w-full h-auto lg:col-span-7"
        />
      </div>
    </section>
  );
}
