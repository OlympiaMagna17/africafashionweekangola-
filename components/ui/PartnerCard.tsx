import Image from "next/image";
import type { Partner } from "@/lib/content/partnerships";

interface PartnerCardProps {
  partner: Partner;
  emptyText?: string;
}

export function PartnerCard({ partner, emptyText = "A confirmar" }: PartnerCardProps) {
  const isEmpty = !partner.name;

  return (
    <article className="group bg-white-pure shadow-subtle hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Image Area - Square aspect ratio for compactness */}
      <div className="aspect-square bg-off-white relative overflow-hidden">
        {partner.image ? (
          <Image
            src={partner.image}
            alt={partner.name || "Parceiro"}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            {isEmpty ? (
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-gold/30 flex items-center justify-center">
                <span className="font-serif text-xl text-gold/40">?</span>
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-dark/5 flex items-center justify-center">
                <span className="font-serif text-2xl text-dark/30">
                  {partner.name!
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              </div>
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-3 text-center">
        {isEmpty ? (
          <p className="font-sans text-xs text-soft/50 italic">{emptyText}</p>
        ) : (
          <h3 className="font-sans text-sm text-dark group-hover:text-gold transition-colors font-medium truncate">
            {partner.name}
          </h3>
        )}
      </div>
    </article>
  );
}
