import { keepSeparators } from "@/lib/text";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  /** Para títulos de varias palabras */
  long?: boolean;
}

/** Apertura de las páginas interiores. */
export function PageHero({ label, title, subtitle, long = false }: PageHeroProps) {
  return (
    <section className="pt-10 lg:pt-14 pb-16 lg:pb-24">
      <div className="wrap">
        <p className="rubric">{label}</p>
        <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end">
          <h1 className={`display text-red ${long ? "t-2 lg:col-span-7" : "t-1 lg:col-span-8"}`}>{keepSeparators(title)}</h1>
          {subtitle && (
            <p className={`display t-3 italic ${long ? "lg:col-span-5" : "lg:col-span-4"} lg:pb-3`}>{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}
