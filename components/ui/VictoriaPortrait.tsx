import Image from "next/image";

export function VictoriaPortrait({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <Image
      src="/victoria/victoria-garcia-2.webp"
      alt={alt}
      width={1200}
      height={1500}
      unoptimized
      priority={priority}
      className="w-full max-w-[500px] mx-auto aspect-[4/5] object-cover"
    />
  );
}
