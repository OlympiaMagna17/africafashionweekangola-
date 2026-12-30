import Image from "next/image";

/** Retrato de Victória, con su marco rojo y oro (.gold-frame en globals.css). */
export function VictoriaPortrait({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <div className="gold-frame">
      <Image
        src="/victoria/victoria-garcia-3.webp"
        alt={alt}
        width={1000}
        height={1250}
        unoptimized
        priority={priority}
      />
    </div>
  );
}
