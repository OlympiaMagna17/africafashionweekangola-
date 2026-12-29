import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";

/** Visión y misión, en dos cuadros iguales lado a lado. */
export async function VisionMission({ locale }: { locale: Locale }) {
  const vision = await getTranslations({ locale, namespace: "visao" });
  const mission = await getTranslations({ locale, namespace: "missao" });
  const box = "p-7 sm:p-10 lg:p-12 xl:p-14";
  const title = "display text-[clamp(2.1rem,3.4vw,3.2rem)] mb-6 lg:mb-8";

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-2 gap-5 lg:gap-7">
        <article id="visao" className={`${box} bg-white-pure border border-dark/15`}>
          <h2 className={title}>{vision("title")}</h2>
          <div className="space-y-5">
            <p>{vision("paragraph1")}</p>
            <p>{vision("paragraph2")}</p>
          </div>
        </article>

        <article id="missao" className={`${box} bg-dark text-off-white`}>
          <h2 className={title}>{mission("title")}</h2>
          <p>{mission("description")}</p>
          <figure className="mt-7 lg:mt-8">
            <blockquote className="display italic font-normal text-gold text-[clamp(1.3rem,1.65vw,1.55rem)] leading-snug text-pretty">
              «{mission("quote")}»
            </blockquote>
            <figcaption className="mt-4 text-base">{mission("quoteAuthor")}</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
