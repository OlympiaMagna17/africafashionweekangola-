"use client";

import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function InnerHeader() {
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-dark py-4" : "bg-dark/90 py-6"
      }`}
    >
      <div className="content-max px-6 flex items-center justify-between">
        {/* Back Button */}
        <Link
          href="/"
          className="flex items-center gap-3 text-off-white hover:text-gold transition-colors group"
        >
          <ArrowLeft
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            strokeWidth={1.5}
          />
          <span className="font-sans text-sm uppercase tracking-widest">
            {t("back")}
          </span>
        </Link>

        {/* Center Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 hover:opacity-80 transition-opacity"
        >
          <span className="font-serif text-xl md:text-2xl tracking-wider text-gold">
            AFWA
          </span>
        </Link>

        {/* Language Switcher */}
        <LanguageSwitcher />
      </div>
    </header>
  );
}
