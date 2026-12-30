/** Cifras grandes entre dos líneas doradas. */
export function BigNumbers({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="grid lg:grid-cols-3 gap-y-10 gap-x-8 border-y border-gold py-12 lg:py-14 text-center">
      {items.map(({ value, label }) => (
        <li key={label}>
          <span className="display block text-[clamp(5rem,10.5vw,10rem)] leading-none">{value}</span>
          <span className="block mt-4 text-lg lg:text-xl text-white-pure">{label}</span>
        </li>
      ))}
    </ul>
  );
}
