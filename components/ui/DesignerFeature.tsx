import Image from "next/image";
import type { Locale } from "@/i18n";
import type { Designer } from "@/lib/content/designers";

interface DesignerFeatureProps {
  designer: Designer;
  locale: Locale;
  /** Las fichas alternan: una con la foto a la izquierda y otra a la derecha. */
  photoRight: boolean;
  labels: { collection: string; honours: string; readMore: string };
}

const paragraph = "font-sans text-base md:text-lg text-soft leading-relaxed";

function Label({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-4 font-sans text-xs uppercase tracking-[0.3em] text-dark font-semibold">
      <span className="w-10 h-0.5 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export function DesignerFeature({ designer, locale, photoRight, labels }: DesignerFeatureProps) {
  const { name, photo, logo, collection } = designer;
  const visible = collection?.text[locale].slice(0, collection.visible) ?? [];
  const more = collection?.text[locale].slice(collection.visible) ?? [];

  return (
    <section
      id={designer.id}
      aria-labelledby={`${designer.id}-name`}
      className={`section-padding px-6 scroll-mt-16 ${photoRight ? "bg-white-pure" : "bg-off-white"}`}
    >
      <div className="content-max grid lg:grid-cols-12 gap-y-20 lg:gap-x-20 items-start">
        <div
          className={`lg:col-span-5 lg:sticky lg:top-28 w-full max-w-md mx-auto lg:max-w-none ${
            photoRight ? "lg:order-2" : ""
          }`}
        >
          <div className="relative">
            <div
              className={`absolute inset-0 border border-gold translate-y-4 ${
                photoRight ? "translate-x-4" : "-translate-x-4"
              }`}
              aria-hidden="true"
            />
            <Image
              src={photo}
              alt={name}
              width={800}
              height={1000}
              unoptimized
              className="relative w-full aspect-[4/5] object-cover"
            />
            {logo && (
              <div
                className={`absolute -bottom-10 w-48 h-36 p-3 flex items-center justify-center shadow-subtle ${
                  photoRight ? "left-6" : "right-6"
                }`}
                style={{ backgroundColor: logo.background }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Label>{designer.country[locale]}</Label>
          <h2
            id={`${designer.id}-name`}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-dark leading-tight mt-6 mb-4"
          >
            {name}
          </h2>
          <p className="font-serif italic text-lg md:text-xl text-soft">{designer.role[locale]}</p>

          {designer.quote && (
            <p className="border-gold-left pl-6 mt-10 font-serif text-2xl md:text-3xl text-dark leading-snug">
              {designer.quote[locale]}
            </p>
          )}

          {designer.bio && (
            <div className="mt-10 space-y-6">
              {designer.bio[locale].map((text) => (
                <p key={text} className={paragraph}>
                  {text}
                </p>
              ))}
            </div>
          )}

          {collection && (
            <div className="mt-16">
              <Label>{labels.collection}</Label>
              <h3 className="font-serif text-2xl md:text-3xl text-dark leading-snug mt-5 mb-6">
                {collection.title[locale]}
              </h3>
              <div className="space-y-6">
                {visible.map((text) => (
                  <p key={text} className={paragraph}>
                    {text}
                  </p>
                ))}
              </div>
              {more.length > 0 && (
                <details className="group mt-8">
                  <summary className="inline-flex items-center gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden border-b border-gold pb-1 font-sans text-sm uppercase tracking-[0.15em] font-medium text-dark group-open:hidden">
                    {labels.readMore}
                    <span className="sr-only">: {collection.title[locale]}</span>
                    <span className="text-red" aria-hidden="true">+</span>
                  </summary>
                  <div className="space-y-6">
                    {more.map((text) => (
                      <p key={text} className={paragraph}>
                        {text}
                      </p>
                    ))}
                  </div>
                </details>
              )}
            </div>
          )}

          {designer.honours && (
            <div className="mt-16">
              <Label>{labels.honours}</Label>
              <ul className="mt-6">
                {designer.honours[locale].map((item) => {
                  const [year, text] = item.split(" · ");
                  return (
                    <li key={item} className="flex gap-6 py-4 border-b border-gold/30">
                      <span className="font-serif text-lg md:text-xl text-dark shrink-0 w-14">{year}</span>
                      <span className={paragraph}>{text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
