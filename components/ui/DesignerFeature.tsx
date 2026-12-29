import Image from "next/image";
import type { Locale } from "@/i18n";
import type { Designer } from "@/lib/content/designers";
import { keepSeparators } from "@/lib/text";

interface DesignerFeatureProps {
  designer: Designer;
  locale: Locale;
  /** Las fichas alternan: una con la foto a la izquierda y otra a la derecha. */
  photoRight: boolean;
  labels: { collection: string; honours: string; readMore: string };
}

function Paragraphs({ texts }: { texts: string[] }) {
  return (
    <div className="space-y-5 max-w-[62ch]">
      {texts.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

function ReadMore({ texts, label, about }: { texts: string[]; label: string; about: string }) {
  if (texts.length === 0) return null;
  return (
    <details className="group mt-5">
      <summary className="link inline-flex items-center min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-medium group-open:hidden">
        {label}
        <span className="sr-only">: {about}</span>
      </summary>
      <Paragraphs texts={texts} />
    </details>
  );
}

/** Portada tipográfica, mientras no llega la foto: el nombre, una palabra por línea. */
function NameCover({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="@container w-full aspect-[4/5] bg-dark text-off-white flex flex-col justify-between p-[7%]"
    >
      <span className="display text-gold font-extrabold text-[11cqw] leading-none">AFWA</span>
      <span className="display text-[27cqw] leading-[0.92]">
        {name.split(" ").map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </span>
    </div>
  );
}

export function DesignerFeature({ designer, locale, photoRight, labels }: DesignerFeatureProps) {
  const { id, name, photo, logo, quote, collection, honours } = designer;
  const bio = designer.bio?.[locale] ?? [];
  const bioVisible = designer.bioVisible ?? bio.length;
  const label = designer.discipline ?? designer.country;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-name`}
      className={`band ${photoRight ? "bg-white-pure" : ""}`}
    >
      <div className="wrap grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
        <div
          className={`lg:col-span-5 lg:sticky lg:top-[calc(var(--head)+32px)] w-full max-w-[540px] mx-auto ${
            photoRight ? "lg:order-2" : ""
          }`}
        >
          {photo ? (
            <Image
              src={photo}
              alt={name}
              width={800}
              height={1000}
              unoptimized
              className="w-full aspect-[4/5] object-cover"
            />
          ) : (
            <NameCover name={name} />
          )}
          {logo && (
            <div
              className="mt-4 h-32 p-5 flex items-center justify-center border border-dark/15"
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

        <div className="lg:col-span-7">
          {label && <p className="rubric">{label[locale]}</p>}
          <h2 id={`${id}-name`} className="display t-2">
            {name}
          </h2>
          <p className="display t-3 italic mt-4">{designer.role[locale]}</p>

          {quote && <p className="display t-quote text-red mt-10 lg:mt-12">{quote[locale]}</p>}

          {bio.length > 0 && (
            <div className="mt-10 lg:mt-12">
              <Paragraphs texts={bio.slice(0, bioVisible)} />
              <ReadMore texts={bio.slice(bioVisible)} label={labels.readMore} about={name} />
            </div>
          )}

          {collection && (
            <div className="mt-14 lg:mt-16">
              <p className="rubric mb-7">{collection.label?.[locale] ?? labels.collection}</p>
              <h3 className="display text-[clamp(2rem,3.2vw,3rem)] mb-6">
                {keepSeparators(collection.title[locale])}
              </h3>
              <Paragraphs texts={collection.text[locale].slice(0, collection.visible)} />
              <ReadMore
                texts={collection.text[locale].slice(collection.visible)}
                label={labels.readMore}
                about={collection.title[locale]}
              />
            </div>
          )}

          {honours && (
            <div className="mt-14 lg:mt-16">
              <p className="rubric mb-3">{labels.honours}</p>
              <ul>
                {honours[locale].map((item) => {
                  const [year, text] = item.split(" · ");
                  return (
                    <li key={item} className="flex items-baseline gap-6 py-4 border-b border-dark/20">
                      <span className="display t-3 text-red shrink-0 w-16">{year}</span>
                      <span>{text}</span>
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
