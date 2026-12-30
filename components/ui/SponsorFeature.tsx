import Image from "next/image";
import type { Locale } from "@/i18n";
import type { Sponsor } from "@/lib/content/sponsors";

/**
 * Cada patrocinador, su propia escena: el logo entero en su recuadro, con el color de la cabecera, y al lado
 * el nombre y lo que aporta. En las pares el logo pasa a la derecha. El blanco del logo se funde con el fondo.
 */
export function SponsorFeature({ sponsor, locale }: { sponsor: Sponsor; locale: Locale }) {
  const { name, logo, contribution } = sponsor;

  return (
    <li className="group grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
      <div className="lg:col-span-7 lg:group-even:order-2 grid place-items-center bg-off-white border border-dark/15 px-8 sm:px-14 py-16 lg:py-24">
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          unoptimized
          className="w-full max-w-[540px] h-auto mix-blend-multiply brightness-[1.02]"
        />
      </div>
      <div className="lg:col-span-5">
        <span className="block w-20 h-1 bg-red mb-7 lg:mb-9" />
        <h2 className="display t-title">{name}</h2>
        {contribution && <p className="text-lg lg:text-xl leading-relaxed mt-4">{contribution[locale]}</p>}
      </div>
    </li>
  );
}
