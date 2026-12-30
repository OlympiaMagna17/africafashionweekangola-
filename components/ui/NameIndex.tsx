import type { Designer } from "@/lib/content/designers";

/** Índice de nombres: cada uno lleva a su ficha, más abajo en la página. */
export function NameIndex({ people }: { people: Designer[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-9 lg:gap-x-12 gap-y-2">
      {people.map(({ id, name }) => (
        <li key={id}>
          <a href={`#${id}`} className="link display inline-flex items-center min-h-11 t-sub">
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
