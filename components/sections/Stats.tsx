"use client";

import { useTranslations } from "next-intl";

export function Stats() {
  const t = useTranslations("visao.stats");

  const stats = [
    { value: "03", labelKey: "days" },
    { value: "\u221e", labelKey: "possibilities" },
    { value: "01", labelKey: "continent" },
  ];

  return (
    <section
      id="stats"
      className="py-24 md:py-32 px-6 bg-dark relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A227' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="content-max relative z-10">
        {/* Stats Grid - horizontal en desktop, vertical en mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              {/* Numero grande en dorado */}
              <span className="font-serif text-7xl md:text-8xl lg:text-9xl font-bold block mb-4 text-gold">
                {stat.value}
              </span>

              {/* Linea decorativa */}
              <div className="w-16 h-px mx-auto mb-4 bg-gold opacity-40" />

              {/* Label en off-white */}
              <span className="font-sans text-sm md:text-base uppercase tracking-[0.3em] text-off-white opacity-80">
                {t(stat.labelKey)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
