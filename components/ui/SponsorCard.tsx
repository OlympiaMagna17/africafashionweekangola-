import Image from "next/image";
import type { Partner } from "@/lib/content/partnerships";

/** Logo (entero, sin recortar) o, si aún no ha llegado, el nombre en grande. */
export function SponsorCard({ sponsor }: { sponsor: Partner }) {
  const { name, country, image } = sponsor;

  return (
    <li className="border border-dark/20 bg-white-pure text-center">
      <div className="relative aspect-[4/3] grid place-items-center p-6">
        {image ? (
          <Image src={image} alt={name ?? ""} fill unoptimized className="object-contain p-8" />
        ) : (
          <span className="display t-sub">{name}</span>
        )}
      </div>
      <div className="px-4 pb-5">
        {image && <h3 className="font-medium">{name}</h3>}
        {country && <p className="text-base">{country}</p>}
      </div>
    </li>
  );
}
