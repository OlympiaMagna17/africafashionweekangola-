import Link from "next/link";
import { designers, designersContent } from "@/lib/content/designers";
import { DesignerCard } from "@/components/ui/DesignerCard";

export function DesignersGrid() {
  return (
    <section className="section-padding px-6 bg-off-white">
      <div className="content-max">
        {/* Introduction */}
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {designers.map((designer, index) => (
            <DesignerCard key={designer.id} designer={designer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
