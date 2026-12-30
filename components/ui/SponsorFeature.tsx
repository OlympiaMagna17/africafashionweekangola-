import Image from "next/image";
import type { Locale } from "@/i18n";
import type { Sponsor } from "@/lib/content/sponsors";

/**
 * Una fila por patrocinador: el logo entero, en grande, y lo que aporta al evento.
 * Entre uno y otro, una línea roja gruesa. El blanco del logo se funde con el fondo.
 */
export function SponsorFeature({ sponsor, locale }: { sponsor: Sponsor; locale: Locale }) {
  const { name, logo, contribution } = sponsor;

  return (
    <li className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center border-t border-dark/20 not-first:border-t-4 not-first:border-red py-14 lg:py-20">
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        unoptimized
        className="lg:col-span-7 w-full max-w-[640px] h-auto mix-blend-multiply brightness-[1.02]"
      />
      <div className="lg:col-span-5">
        <h2 className="display text-[clamp(2.1rem,3.4vw,3.25rem)]">{name}</h2>
        {contribution && <p className="text-lg lg:text-xl leading-relaxed mt-5">{contribution[locale]}</p>}
      </div>
    </li>
  );
}
