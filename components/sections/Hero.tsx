"use client";

import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");
  // El año es la última palabra y va en rojo.
  const dates = t("dates").split(" ");

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative bg-dark"
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A227' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo AFWA - grande en off-white */}
        <h1 className="font-serif text-[5rem] md:text-[8rem] lg:text-[12rem] font-bold leading-none tracking-wider mb-2 text-off-white">
          {t("logo")}
        </h1>

        {/* Linea decorativa dorada */}
        <div className="w-32 md:w-48 h-0.5 mx-auto mb-8 bg-gold" />

        {/* Africa Fashion Week Angola - en dorado */}
        <h2 className="font-serif text-xl md:text-2xl lg:text-3xl tracking-wide mb-8 text-gold">
          {t("title")}
        </h2>

        {/* Tema - en off-white */}
        <div className="inline-block mb-8">
          <span className="font-sans text-sm md:text-base uppercase tracking-[0.6em] text-off-white">
            {t("theme")}
          </span>
        </div>

        {/* Fechas */}
        <p className="font-sans text-base md:text-lg tracking-widest mb-4 text-off-white">
          {dates.slice(0, -1).join(" ")}{" "}
          <span className="text-red font-semibold">{dates.at(-1)}</span>
        </p>

        {/* Ubicacion - en off-white */}
        <p className="font-sans text-sm uppercase tracking-[0.3em] text-off-white opacity-80">
          {t("location")}
        </p>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-gold opacity-60 animate-scroll" />
      </div>
    </section>
  );
}
