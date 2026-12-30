import Image from "next/image";

/** Retrato de Victória con marco: el dorado de Victoria Models y, por fuera, una línea roja. */
export function VictoriaPortrait({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <Image
      src="/victoria/victoria-garcia-3.webp"
      alt={alt}
      width={1000}
      height={1250}
      unoptimized
      priority={priority}
      className="w-full max-w-[530px] mx-auto border-[13px] lg:border-[17px] border-gold outline-[3px] -outline-offset-[3px] outline-red"
    />
  );
}
