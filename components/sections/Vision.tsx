"use client";

import { useTranslations } from "next-intl";

export function Vision() {
  const t = useTranslations("visao");

  return (
    <section id="visao" className="section-padding px-6 bg-off-white">
      <div className="content-max max-w-4xl mx-auto text-center">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold">
          {t("label")}
        </span>

        {/* Titulo - serif elegante en gris oscuro */}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-10 text-dark">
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

        {/* Detalle decorativo dorado inferior */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="w-12 h-px bg-gold" />
          <div className="w-2 h-2 rotate-45 border border-gold" />
          <div className="w-12 h-px bg-gold" />
        </div>
      </div>
    </section>
  );
}
