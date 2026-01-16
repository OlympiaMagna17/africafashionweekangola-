import Image from "next/image";
import type { Designer } from "@/lib/content/designers";

interface DesignerCardProps {
  designer: Designer;
  index: number;
}

export function DesignerCard({ designer, index }: DesignerCardProps) {
  const isEmpty = !designer.name;

  return (
    <article
      className="group bg-white-pure shadow-subtle hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      {/* Image Area */}
      <div className="aspect-[3/4] bg-off-white relative overflow-hidden">
        {designer.image ? (
          <Image
            src={designer.image}
            alt={designer.name || "Designer"}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            {isEmpty ? (
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-gold/30 flex items-center justify-center">
                <span className="font-serif text-2xl text-gold/40">?</span>
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-dark/5 flex items-center justify-center">
                <span className="font-serif text-3xl text-dark/30">
                  {designer.name!
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
            )}
          </div>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-300" />
      </div>

      {/* Content - Name & Country */}
      <div className="p-5 text-center">
        {isEmpty ? (
          <>
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold/60 block mb-1">
              Em breve
            </span>
            <p className="font-sans text-sm text-soft/50 italic">
              Designer a confirmar
            </p>
          </>
        ) : (
          <>
            {/* Name */}
            <h3 className="font-serif text-lg md:text-xl text-dark group-hover:text-gold transition-colors mb-1">
              {designer.name}
            </h3>
            {/* Country */}
            {designer.country && (
              <span className="font-sans text-sm text-gold tracking-wide">
                {designer.country}
              </span>
            )}
          </>
        )}
      </div>
    </article>
  );
}
