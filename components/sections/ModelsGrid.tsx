import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { modelGroups } from "@/lib/content/models";

// Siempre cinco en ordenador, tres en tableta y dos en móvil, para que las fotos no cambien de
// tamaño según van llegando: con el cartel completo, 30 mujeres son seis filas y 20 hombres, cuatro.
// Si en la última fila queda una sola, va al centro.
const alone = {
  mobile: "max-md:[&>li:last-child]:col-span-2 max-md:[&>li:last-child]:mx-auto max-md:[&>li:last-child]:w-[calc(50%-0.5rem)]",
  tablet: "md:max-lg:[&>li:last-child]:col-start-2",
  desktop: "lg:[&>li:last-child]:col-start-3",
};

function columns(count: number) {
  return [
    "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
    count % 2 === 1 && alone.mobile,
    count % 3 === 1 && alone.tablet,
    count % 5 === 1 && alone.desktop,
  ]
    .filter(Boolean)
    .join(" ");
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
          <ul className={`grid gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-20 ${columns(models.length)}`}>
            {models.map(({ id: model, name, photo }) => (
              <li key={model}>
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
