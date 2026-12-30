import Image from "next/image";

/** Retrato de Victória: una línea roja y, por dentro, una sombra de oro claro que sale de la foto. */
export function VictoriaPortrait({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <div className="max-w-[530px] mx-auto border-[3px] border-red p-3 lg:p-4 overflow-clip">
      <Image
        src="/victoria/victoria-garcia-3.webp"
        alt={alt}
        width={1000}
        height={1250}
        unoptimized
        priority={priority}
        className="block w-full h-auto shadow-[0_0_12px_3px_#EBC044] lg:shadow-[0_0_16px_4px_#EBC044]"
      />
    </div>
  );
}
