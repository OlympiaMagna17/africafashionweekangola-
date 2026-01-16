"use client";

import { useTranslations } from "next-intl";

export function PartnershipsHero() {
  const t = useTranslations("partnerships.hero");

  return (
    <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-6 bg-dark relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="partnerships-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#C9A227"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#partnerships-grid)" />
        </svg>
      </div>

      <div className="content-max text-center relative z-10">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-4 block text-gold">
          {t("label")}
        </span>

        {/* Title */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-off-white mb-6 tracking-wide">
          {t("title")}
        </h1>

        {/* Gold line */}
        <div className="w-20 h-0.5 mx-auto mb-6 bg-gold" />

        {/* Subtitle */}
        <p className="font-sans text-sm md:text-base text-off-white/80 max-w-xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
      </div>
    </section>
  );
}
