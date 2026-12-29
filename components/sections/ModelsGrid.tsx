import Image from "next/image";
import { models } from "@/lib/content/models";

/** Retratos en cuadrícula, con el nombre debajo y nada más. De tres en tres; desde siete, de cuatro en cuatro. */
export function ModelsGrid() {
  return (
    <section className="pb-24 lg:pb-36">
      <ul
        className={`wrap grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-20 ${
          models.length > 6 ? "lg:grid-cols-4" : ""
        }`}
      >
        {models.map(({ id, name, photo }) => (
          <li key={id}>
            <figure>
              <Image
                src={photo}
                alt={name}
                width={900}
                height={1200}
                unoptimized
                className="w-full aspect-[3/4] object-cover"
              />
              <figcaption className="display text-[clamp(1.3rem,2vw,1.8rem)] mt-4 lg:mt-5">{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
