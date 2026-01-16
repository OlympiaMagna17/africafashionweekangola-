"use client";

import { useTranslations } from "next-intl";

export function Mission() {
  const t = useTranslations("missao");

  return (
    <section id="missao" className="section-padding px-6 bg-dark">
      <div className="content-max max-w-4xl mx-auto">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-center text-gold">
          {t("label")}
        </span>

        {/* Titulo - serif elegante en off-white */}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-10 text-center text-off-white">
          {t("title")}
        </h2>

        {/* Linea decorativa dorada */}
        <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

        {/* Descripcion - texto off-white */}
        <p className="font-sans text-base md:text-lg leading-relaxed mb-16 text-center text-off-white opacity-90 max-w-3xl mx-auto">
          {t("description")}
        </p>

        {/* Cita destacada con borde izquierdo dorado */}
        <div className="border-l-4 border-gold pl-8 py-4 max-w-3xl mx-auto">
          <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-6 text-off-white">
            &ldquo;{t("quote")}&rdquo;
          </p>
          <cite className="font-sans text-sm uppercase tracking-widest not-italic text-gold">
            &mdash; {t("quoteAuthor")}
          </cite>
        </div>
      </div>
    </section>
  );
}
