import Image from "next/image";
import type { Sponsor } from "@/lib/content/sponsors";

interface SponsorCardProps {
  sponsor: Sponsor;
  index: number;
}

export function SponsorCard({ sponsor, index }: SponsorCardProps) {
  const isEmpty = !sponsor.name;

  return (
    <article
      className="group bg-white-pure shadow-subtle hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      {/* Image Area */}
      <div className="aspect-[3/4] bg-off-white relative overflow-hidden">
        {sponsor.image ? (
          <Image
            src={sponsor.image}
            alt={sponsor.name || "Patrocinador"}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : isEmpty ? (
          <div className="absolute inset-4 placeholder-block rounded-lg" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-dark/5 flex items-center justify-center">
              <span className="font-serif text-3xl text-dark/30">
                {sponsor.name!
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
          </div>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-300" />
      </div>

      {/* Content - Name & Country */}
      <div className="p-5 text-center">
        {isEmpty ? (
          <div className="placeholder-block h-4 w-2/3 mx-auto rounded" />
        ) : (
          <>
            <h3 className="font-serif text-lg md:text-xl text-dark group-hover:text-gold transition-colors mb-1">
              {sponsor.name}
            </h3>
            {sponsor.country && (
              <span className="font-sans text-sm text-gold tracking-wide">
                {sponsor.country}
              </span>
            )}
          </>
        )}
      </div>
    </article>
  );
}
