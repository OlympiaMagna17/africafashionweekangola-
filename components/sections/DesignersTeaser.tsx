import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { designers } from "@/lib/content/designers";
import { Link } from "@/lib/i18n/navigation";

// Un retrato por participante en la portada, cada uno lleva a su ficha. En el
// ordenador van todos en una fila; en móvil y tableta, de dos en dos, y si son
// impares el primero ocupa el ancho entero.
export async function DesignersTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers.teaser" });
  const wide = designers.length % 2 === 1 ? 0 : -1;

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

      <ul className="grid grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none gap-1">
        {designers.map((designer, index) => (
          <li key={designer.id} className={index === wide ? "max-lg:col-span-2" : ""}>
            <Link
              href={`/designers#${designer.id}`}
              locale={locale}
              className={`group relative block overflow-hidden lg:aspect-[1/2] ${
                index === wide ? "aspect-[4/5]" : "aspect-[3/5]"
              } focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold`}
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
              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6 xl:p-8">
                <span className="block w-10 h-0.5 bg-gold mb-5 transition-all duration-500 group-hover:w-20" />
                <span className="block font-serif text-2xl sm:text-3xl lg:text-2xl xl:text-3xl text-off-white leading-tight mb-2">
                  {designer.name}
                </span>
                <span className="block font-serif italic text-sm sm:text-base text-off-white leading-snug">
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
