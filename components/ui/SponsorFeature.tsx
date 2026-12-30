import Image from "next/image";
import type { Locale } from "@/i18n";
import type { Sponsor } from "@/lib/content/sponsors";
import { Scene } from "@/components/ui/Scene";

/** Un patrocinador: su logo entero, el nombre y lo que aporta. El blanco del logo se funde con el fondo. */
export function SponsorFeature({ sponsor, locale }: { sponsor: Sponsor; locale: Locale }) {
  const { name, logo, contribution } = sponsor;

  return (
    <Scene
      figure={
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          unoptimized
          className="w-full max-w-[540px] h-auto mix-blend-multiply brightness-[1.02]"
        />
      }
    >
      <h2 className="display t-title">{name}</h2>
      {contribution && <p className="text-lg lg:text-xl leading-relaxed mt-4">{contribution[locale]}</p>}
    </Scene>
  );
}
