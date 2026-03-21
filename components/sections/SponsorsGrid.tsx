import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { sponsors, sponsorsContent } from "@/lib/content/sponsors";
import { SponsorCard } from "@/components/ui/SponsorCard";
import {
  PlatinumMark,
  GoldMark,
  SilverMark,
} from "@/components/ui/PlaceholderIllustrations";

export async function SponsorsGrid({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "sponsors" });
  const hasConfirmed = sponsors.some((s) => s.name);

  if (!hasConfirmed) {
    return (
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max">
          {/* Section title + description */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-dark mb-4 tracking-wide">
              {t("placeholder.title")}
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed">
              {t("placeholder.description")}
            </p>
          </div>

          {/* Platinum tier */}
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-8 max-w-3xl mx-auto">
              <div className="flex-1 h-px bg-gold/30" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold font-bold">
                {t("placeholder.tiers.platinum")}
              </span>
              <div className="flex-1 h-px bg-gold/30" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="placeholder-block h-28 md:h-36 rounded-xl flex items-center justify-center"
                >
                  <PlatinumMark />
                </div>
              ))}
            </div>
          </div>

          {/* Gold tier */}
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-8 max-w-3xl mx-auto">
              <div className="flex-1 h-px bg-gold/20" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold/70 font-semibold">
                {t("placeholder.tiers.gold")}
              </span>
              <div className="flex-1 h-px bg-gold/20" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-3xl mx-auto">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="placeholder-block h-24 md:h-28 rounded-lg flex items-center justify-center"
                >
                  <GoldMark />
                </div>
              ))}
            </div>
          </div>

          {/* Silver tier */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8 max-w-3xl mx-auto">
              <div className="flex-1 h-px bg-gold/15" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-soft/50 font-semibold">
                {t("placeholder.tiers.silver")}
              </span>
              <div className="flex-1 h-px bg-gold/15" />
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-3xl mx-auto">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="placeholder-block h-16 md:h-20 rounded-lg flex items-center justify-center"
                >
                  <SilverMark />
                </div>
              ))}
            </div>
          </div>

          {/* Sectors we're looking for */}
          <div className="mb-16 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-px bg-gold/20" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-dark/60 font-semibold">
                {t("placeholder.sectors.title")}
              </span>
              <div className="flex-1 h-px bg-gold/20" />
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {(["airlines", "hotels", "textile", "cosmetics", "technology", "luxury"] as const).map((sector) => (
                <span
                  key={sector}
                  className="inline-block px-5 py-2.5 bg-white-pure border border-gold/20 text-dark/70 font-sans text-sm tracking-wide hover:border-gold/50 hover:text-gold transition-colors duration-300"
                >
                  {t(`placeholder.sectors.${sector}`)}
                </span>
              ))}
            </div>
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
            {sponsorsContent.intro.textBefore}
            <Link
              href="/"
              className="text-gold hover:text-red transition-colors font-medium"
            >
              {sponsorsContent.intro.linkText}
            </Link>
            {sponsorsContent.intro.textAfter}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {sponsors.map((sponsor, index) => (
            <SponsorCard key={sponsor.id} sponsor={sponsor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
