import { getTranslations } from "next-intl/server";
import {
  partners,
  institutionalSupport,
  africanCountries,
  specialGuests,
  partnershipsContent,
} from "@/lib/content/partnerships";
import { PartnerCard } from "@/components/ui/PartnerCard";

export async function PartnershipsContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "partnerships" });

  return (
    <div className="bg-off-white">
      {/* Section 1: Parcerias */}
      <section className="py-16 md:py-20 px-6">
        <div className="content-max">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold mb-4 tracking-wide">
              {partnershipsContent.sections.partners.label}
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-4 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed max-w-lg mx-auto">
              {partnershipsContent.sections.partners.description}
            </p>
          </div>

          {/* Partners Grid - 5 columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {partners.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                placeholderText={t("sections.partners.placeholder")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="content-max px-6">
        <div className="w-full h-px bg-gold/20" />
      </div>

      {/* Section 2: Apoios Institucionais */}
      <section className="py-16 md:py-20 px-6">
        <div className="content-max">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold mb-4 tracking-wide">
              {partnershipsContent.sections.institutional.label}
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-4 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed max-w-lg mx-auto">
              {partnershipsContent.sections.institutional.description}
            </p>
          </div>

          {/* Institutional Grid - 5 columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {institutionalSupport.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                placeholderText={t("sections.institutional.placeholder")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="content-max px-6">
        <div className="w-full h-px bg-gold/20" />
      </div>

      {/* Section 3: País Anfitrião + Países Africanos Convidados */}
      <section className="py-16 md:py-20 px-6">
        <div className="content-max">
          {/* Angola - País Anfitrião */}
          <div className="text-center mb-12">
            <div className="inline-flex flex-col items-center p-6 bg-white-pure shadow-subtle">
              <span className="text-5xl mb-3">🇦🇴</span>
              <span className="font-serif text-xl text-dark font-medium mb-1">Angola</span>
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold font-bold">
                {partnershipsContent.sections.hostCountry.label}
              </span>
            </div>
          </div>

          {/* Section Header - Países Convidados */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold mb-4 tracking-wide">
              {partnershipsContent.sections.countries.label}
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-4 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed max-w-lg mx-auto">
              {partnershipsContent.sections.countries.description}
            </p>
          </div>

          {/* African Countries Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3 max-w-5xl mx-auto">
            {africanCountries.map((country) => (
              <div
                key={country.id}
                className="group flex flex-col items-center p-3 bg-white-pure shadow-subtle hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {country.flag}
                </span>
                <span className="font-sans text-[10px] text-dark text-center leading-tight group-hover:text-gold transition-colors">
                  {country.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="content-max px-6">
        <div className="w-full h-px bg-gold/20" />
      </div>

      {/* Section 4: Convidados de Excepção */}
      <section className="py-16 md:py-20 px-6">
        <div className="content-max">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold mb-4 tracking-wide">
              {partnershipsContent.sections.specialGuests.label}
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-4 bg-gold" />
            <p className="font-sans text-base md:text-lg text-soft leading-relaxed max-w-lg mx-auto">
              {partnershipsContent.sections.specialGuests.description}
            </p>
          </div>

          {/* Special Guests - Larger, more prominent */}
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {specialGuests.map((guest) => (
              <div
                key={guest.id}
                className="group flex flex-col items-center p-6 bg-white-pure shadow-subtle hover:shadow-md transition-all duration-300 hover:-translate-y-1 w-[130px]"
              >
                {/* Icon container - fixed height */}
                <div className="h-10 flex items-center justify-center mb-2">
                  {guest.flag ? (
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {guest.flag}
                    </span>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <span className="font-serif text-sm text-gold font-bold">
                        {guest.name.slice(0, 2)}
                      </span>
                    </div>
                  )}
                </div>
                {/* Name - fixed height */}
                <div className="h-10 flex items-center justify-center">
                  <span className="font-sans text-sm text-dark text-center font-medium group-hover:text-gold transition-colors leading-tight">
                    {guest.name}
                  </span>
                </div>
                {/* Label - fixed height (always present for alignment) */}
                <div className="h-4 flex items-center justify-center">
                  {guest.type === "organization" && (
                    <span className="font-sans text-[9px] text-soft/60 uppercase tracking-wider">
                      Organização
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
