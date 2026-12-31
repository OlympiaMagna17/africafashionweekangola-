import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { modelGroups } from "@/lib/content/models";

/** De cinco, cuatro o tres en fondo: lo que deje las filas completas o, al menos, ninguna foto sola. */
function columns(count: number) {
  if (count % 5 === 0 || count % 12 === 1) {
    // En tableta van de tres en tres; si sobra una, al centro.
    return `md:grid-cols-3 lg:grid-cols-5 ${count % 3 === 1 ? "md:max-lg:[&>li:last-child]:col-start-2" : ""}`;
  }
  if (count % 4 === 0 || count % 3 === 1) return "md:grid-cols-4";
  if (count % 3 === 0 || count <= 6) return "md:grid-cols-3";
  return "md:grid-cols-3 lg:grid-cols-4";
}

/** Mujeres y hombres, cada grupo en su cuadrícula: el retrato, el nombre debajo y nada más. */
export async function ModelsGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "models.groups" });

  return (
    <div className="wrap pb-24 lg:pb-36 space-y-24 lg:space-y-36">
      {modelGroups.map(({ id, models }) => (
        <section key={id} aria-labelledby={id}>
          <h2 id={id} className="rubric">
            {t(id)}
          </h2>
          <ul className={`grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-20 ${columns(models.length)}`}>
            {models.map(({ id: model, name, photo }) => (
              <li
                key={model}
                className="max-md:last:odd:col-span-2 max-md:last:odd:mx-auto max-md:last:odd:w-[calc(50%-0.5rem)]"
              >
                <figure className="group">
                  <Image
                    src={photo}
                    alt={name}
                    width={900}
                    height={1200}
                    unoptimized
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <figcaption className="display t-name mt-4 lg:mt-5 transition-colors duration-250 group-hover:text-red">{name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
