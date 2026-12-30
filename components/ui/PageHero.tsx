import { keepSeparators } from "@/lib/text";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  /** Para nombres de página muy largos: ocupan toda la línea y el subtítulo va debajo */
  long?: boolean;
}

/** Apertura de las páginas interiores. La «e» de «Beleza e música» no se queda sola al final de la línea. */
export function PageHero({ label, title, subtitle, long = false }: PageHeroProps) {
  return (
    <section className="pt-10 lg:pt-14 pb-16 lg:pb-24">
      <div className="wrap">
        <p className="rubric">{label}</p>
        <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end">
          <h1 className={`display text-red ${long ? "t-page-long lg:col-span-12" : "t-page lg:col-span-8"}`}>{keepSeparators(title).replace(/ (e|and|et) /g, " $1\u00a0")}</h1>
          {subtitle && (
            <p className={`display t-sub italic ${long ? "lg:col-span-9" : "lg:col-span-4 lg:pb-3"}`}>{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}
