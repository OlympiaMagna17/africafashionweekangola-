"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";

export function SectionNav() {
  const t = useTranslations("sectionNav");
  const [activeSection, setActiveSection] = useState("hero");

  const sections = [
    { id: "hero", labelKey: "home" },
    { id: "designers", labelKey: "designers" },
    { id: "apresentacao", labelKey: "about" },
    { id: "missao", labelKey: "mission" },
    { id: "visao", labelKey: "vision" },
    { id: "stats", labelKey: "stats" },
    { id: "valores", labelKey: "values" },
    { id: "footer", labelKey: "contact" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
      {sections.map(({ id, labelKey }) => (
        <button
          key={id}
          onClick={() => scrollToSection(id)}
          className="group relative flex items-center justify-end"
          aria-label={`${t("navigateTo")} ${t(labelKey)}`}
        >
          <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs uppercase tracking-wider whitespace-nowrap text-gold">
            {t(labelKey)}
          </span>
          <span
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              activeSection === id
                ? "bg-gold scale-125"
                : "bg-transparent border border-gold/40"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}
