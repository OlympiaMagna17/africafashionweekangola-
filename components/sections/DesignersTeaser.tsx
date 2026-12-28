import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { designers } from "@/lib/content/designers";
import { Link } from "@/lib/i18n/navigation";

// Tres retratos en la portada que llevan a la ficha de cada participante.
export async function DesignersTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers.teaser" });

  return (
    <section id="designers" className="bg-dark pt-20 md:pt-24 pb-20 md:pb-24">
      <div className="px-6 text-center mb-14 md:mb-16">
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold">
          {t("label")}
        </span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-off-white text-balance">
          {t("title")}
        </h2>
      </div>

      <ul className="grid md:grid-cols-3 gap-1">
        {designers.slice(0, 3).map((designer) => (
          <li key={designer.id}>
            <Link
              href={`/designers#${designer.id}`}
              locale={locale}
              className="group relative block overflow-hidden aspect-[4/5] md:aspect-[3/4] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
            >
              <Image
                src={designer.photo}
                alt=""
                fill
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span
                className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/90 via-black/55 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute inset-x-0 bottom-0 p-6 lg:p-10">
                <span className="block w-10 h-0.5 bg-gold mb-5 transition-all duration-500 group-hover:w-24" />
                <span className="block font-serif text-3xl lg:text-4xl text-off-white leading-tight mb-2">
                  {designer.name}
                </span>
                <span className="block font-serif italic text-base lg:text-lg text-off-white leading-snug">
                  {designer.role[locale]}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="px-6 text-center mt-14 md:mt-16">
        <Link href="/designers" locale={locale} className="btn-red inline-block font-sans font-medium">
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
