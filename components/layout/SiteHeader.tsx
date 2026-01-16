"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/designers", labelKey: "designers", isPage: true },
    { href: "/patrocinadores", labelKey: "sponsors", isPage: true },
    { href: "/parcerias", labelKey: "partnerships", isPage: true },
    { href: "/contacto", labelKey: "contact", isPage: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-dark py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="content-max px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/victoria"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Star
            className="w-4 h-4 text-red fill-red animate-star"
            strokeWidth={1.5}
          />
          <div className="flex flex-col items-center leading-tight">
            <span className="font-sans text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-off-white/70 mb-0.5">
              {t("organization")}
            </span>
            <span className="font-serif text-lg md:text-xl tracking-[0.2em] text-gold italic">
              VICTORIA
            </span>
            <span className="font-sans text-[10px] md:text-xs tracking-[0.25em] text-gold italic">
              Models
            </span>
          </div>
          <Star
            className="w-4 h-4 text-red fill-red animate-star-delayed"
            strokeWidth={1.5}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) =>
            item.isPage ? (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-sm uppercase tracking-widest text-off-white hover:text-gold transition-colors"
              >
                {t(item.labelKey)}
              </Link>
            ) : (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="font-sans text-sm uppercase tracking-widest text-off-white hover:text-gold transition-colors"
              >
                {t(item.labelKey)}
              </button>
            )
          )}
          <LanguageSwitcher />
        </nav>

        {/* Mobile Menu Button + Language Switcher */}
        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-off-white hover:text-gold transition-colors"
            aria-label={t("menu")}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark">
          <nav className="flex flex-col py-4">
            {navItems.map((item) =>
              item.isPage ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-sans text-sm uppercase tracking-widest text-off-white hover:text-gold transition-colors py-3 px-6 text-left block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(item.labelKey)}
                </Link>
              ) : (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="font-sans text-sm uppercase tracking-widest text-off-white hover:text-gold transition-colors py-3 px-6 text-left"
                >
                  {t(item.labelKey)}
                </button>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
