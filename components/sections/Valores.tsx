"use client";

import { useTranslations } from "next-intl";
import { Sparkles, Globe, Leaf, Users, Heart } from "lucide-react";

const iconMap = {
  sparkles: Sparkles,
  globe: Globe,
  leaf: Leaf,
  users: Users,
  heart: Heart,
};

const valuesConfig = [
  { key: "creativity", icon: "sparkles" },
  { key: "culture", icon: "globe" },
  { key: "sustainability", icon: "leaf" },
  { key: "empowerment", icon: "users" },
  { key: "philanthropy", icon: "heart" },
];

export function Valores() {
  const t = useTranslations("valores");

  return (
    <section id="valores" className="section-padding px-6 bg-off-white">
      <div className="content-max">
        {/* Label */}
        <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-center text-gold">
          {t("label")}
        </span>

        {/* Titulo - serif elegante en gris oscuro */}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-16 text-center text-dark">
          {t("title")}
        </h2>

        {/* Cards de valores - grid 2x2 en desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {valuesConfig.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const isLast = index === valuesConfig.length - 1;
            const isOddTotal = valuesConfig.length % 2 === 1;
            return (
              <div
                key={item.key}
                className={`bg-white-pure p-8 md:p-10 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isLast && isOddTotal ? "md:col-span-2 md:max-w-[calc(50%-1rem)] md:mx-auto" : ""
                }`}
              >
                {/* Icono en dorado */}
                <div className="w-14 h-14 flex items-center justify-center mb-6 border border-gold">
                  <Icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                </div>

                {/* Titulo del valor - gris oscuro */}
                <h3 className="font-serif text-xl md:text-2xl mb-4 text-dark">
                  {t(`${item.key}.title`)}
                </h3>

                {/* Descripcion - texto suave */}
                <p className="font-sans text-base leading-relaxed text-soft">
                  {t(`${item.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
