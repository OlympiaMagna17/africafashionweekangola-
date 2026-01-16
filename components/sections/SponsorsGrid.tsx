import Link from "next/link";
import { sponsors, sponsorsContent } from "@/lib/content/sponsors";
import { SponsorCard } from "@/components/ui/SponsorCard";

export function SponsorsGrid() {
  return (
    <section className="section-padding px-6 bg-off-white">
      <div className="content-max">
        {/* Introduction */}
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {sponsors.map((sponsor, index) => (
            <SponsorCard key={sponsor.id} sponsor={sponsor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
