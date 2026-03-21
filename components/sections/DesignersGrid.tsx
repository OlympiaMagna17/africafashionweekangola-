import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { designers, designersContent } from "@/lib/content/designers";
import { DesignerCard } from "@/components/ui/DesignerCard";
import { DesignerIllustration } from "@/components/ui/PlaceholderIllustrations";

export async function DesignersGrid({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "designers" });
  const hasConfirmed = designers.some((d) => d.name);

  if (!hasConfirmed) {
    return (
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max">
          {/* Title, subtitle & description */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-dark mb-3 tracking-wide">
              {t("placeholder.title")}
            </h2>
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-5">
              {t("placeholder.subtitle")}
            </p>
            <div className="w-16 h-0.5 mx-auto mb-6 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed">
              {t("placeholder.description")}
            </p>
          </div>

          {/* Shimmer blocks with fashion illustrations */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 max-w-4xl mx-auto mb-14">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="placeholder-block aspect-[3/4] rounded-lg flex items-center justify-center"
              >
                <DesignerIllustration variant={i} />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href={`/${locale}/contacto`}
              className="inline-block border-2 border-gold text-gold hover:bg-gold hover:text-off-white transition-all duration-300 px-8 py-3.5 text-sm uppercase tracking-[0.15em] font-sans font-medium"
            >
              {t("placeholder.cta")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding px-6 bg-off-white">
      <div className="content-max">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-sans text-base md:text-lg text-soft leading-relaxed">
            {designersContent.intro.textBefore}
            <Link
              href="/"
              className="text-gold hover:text-red transition-colors font-medium"
            >
              {designersContent.intro.linkText}
            </Link>
            {designersContent.intro.textAfter}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {designers.map((designer, index) => (
            <DesignerCard key={designer.id} designer={designer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
