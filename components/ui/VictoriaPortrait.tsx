import Image from "next/image";

/** Retrato de Victória con marco rojo: una línea fina y aire alrededor de la foto. */
export function VictoriaPortrait({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <Image
      src="/victoria/victoria-garcia-3.webp"
      alt={alt}
      width={1000}
      height={1250}
      unoptimized
      priority={priority}
      className="w-full max-w-[530px] mx-auto border-[3px] border-red p-2.5 lg:p-3.5"
    />
  );
}
