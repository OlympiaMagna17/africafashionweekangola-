"use client";

import { useTranslations } from "next-intl";

export function DesignersHero() {
  const t = useTranslations("designers.hero");

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 bg-dark relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="designers-grid"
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
          <rect width="100%" height="100%" fill="url(#designers-grid)" />
        </svg>
      </div>

      <div className="content-max text-center relative z-10">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold">
          {t("label")}
        </span>

        {/* Title */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-off-white mb-8 tracking-wide">
          {t("title")}
        </h1>

        {/* Gold line */}
        <div className="w-24 h-0.5 mx-auto mb-8 bg-gold" />

        {/* Subtitle */}
        <p className="font-sans text-base md:text-lg text-off-white/80 max-w-2xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
      </div>
    </section>
  );
}
