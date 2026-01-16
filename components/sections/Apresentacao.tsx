"use client";

import { useTranslations } from "next-intl";

export function Apresentacao() {
  const t = useTranslations("apresentacao");

  return (
    <section id="apresentacao" className="section-padding px-6 bg-off-white">
      <div className="content-max text-center">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold">
          {t("label")}
        </span>

        {/* Titulo - serif elegante en gris oscuro */}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-10 leading-relaxed text-dark">
          {t("title")}
        </h2>

        {/* Linea decorativa dorada */}
        <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

        {/* Paragrafos - texto suave */}
        <div className="space-y-6 max-w-3xl mx-auto">
          <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
            {t("paragraph1")}
          </p>
          <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
            {t("paragraph2")}
          </p>
        </div>
      </div>
    </section>
  );
}
