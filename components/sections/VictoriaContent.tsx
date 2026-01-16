"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import {
  ArrowLeft,
  Star,
  Quote,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function VictoriaContent() {
  const t = useTranslations("victoria");
  const tFooter = useTranslations("footer");

  return (
    <main className="min-h-screen bg-off-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-off-white/95 backdrop-blur-sm border-b border-gold/20">
        <div className="content-max px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-dark hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span className="font-sans text-xs uppercase tracking-[0.4em]">
              {t("header.back")}
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Star className="w-2.5 h-2.5 text-red fill-red" strokeWidth={1.5} />
            <span className="font-serif text-xs tracking-[0.2em] text-gold font-bold italic">
              {t("header.brand")}
            </span>
            <Star className="w-2.5 h-2.5 text-red fill-red" strokeWidth={1.5} />
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding px-6 pt-32">
        <div className="content-max text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Star className="w-3 h-3 text-red fill-red" strokeWidth={1.5} />
            <Star className="w-2 h-2 text-gold fill-gold" strokeWidth={1.5} />
            <Star className="w-3 h-3 text-red fill-red" strokeWidth={1.5} />
          </div>

          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold font-bold">
            {t("hero.label")}
          </span>

          <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 leading-relaxed text-dark">
            {t("hero.title")}
          </h1>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <p className="font-sans text-base md:text-lg leading-relaxed text-soft max-w-3xl mx-auto">
            {t("hero.description")}
          </p>
        </div>
      </section>

      {/* Quote Section */}
      <section className="section-padding px-6 bg-dark">
        <div className="content-max max-w-4xl mx-auto">
          <div className="border-l-4 border-gold pl-8 py-4 max-w-3xl mx-auto">
            <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-6 text-off-white">
              &laquo;{t("quote1")}&raquo;
            </p>
            <cite className="font-sans text-sm uppercase tracking-widest not-italic text-gold font-bold">
              &mdash; {t("hero.title")}
            </cite>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max text-center">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold font-bold">
            {t("visionary.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 leading-relaxed text-dark">
            {t("visionary.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("visionary.paragraph1")}
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("visionary.paragraph2")}
            </p>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="section-padding px-6 bg-dark">
        <div className="content-max max-w-4xl mx-auto">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-center text-gold font-bold">
            {t("legacy.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 text-center text-off-white">
            {t("legacy.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <div className="grid grid-cols-3 gap-6 text-center mb-12">
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold font-bold mb-2">
                24
              </p>
              <p className="font-sans text-xs uppercase tracking-[0.4em] text-off-white opacity-80">
                {t("legacy.stats.editions")}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold font-bold mb-2">
                20+
              </p>
              <p className="font-sans text-xs uppercase tracking-[0.4em] text-off-white opacity-80">
                {t("legacy.stats.experience")}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold font-bold mb-2">
                3
              </p>
              <p className="font-sans text-xs uppercase tracking-[0.4em] text-off-white opacity-80">
                {t("legacy.stats.events")}
              </p>
            </div>
          </div>

          <p className="font-sans text-base md:text-lg leading-relaxed text-center text-off-white opacity-90 max-w-3xl mx-auto">
            {t("legacy.description")}
          </p>
        </div>
      </section>

      {/* Vision Quote */}
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max max-w-4xl mx-auto">
          <Quote
            className="w-10 h-10 text-gold/40 mx-auto mb-8"
            strokeWidth={1}
          />

          <div className="border-l-4 border-red pl-8 py-4 max-w-3xl mx-auto">
            <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-6 text-dark">
              &laquo;{t("quote2")}&raquo;
            </p>
            <cite className="font-sans text-sm uppercase tracking-widest not-italic text-gold font-bold">
              &mdash; {t("hero.title")}
            </cite>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding px-6 bg-white-pure">
        <div className="content-max text-center">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold font-bold">
            {t("impact.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 leading-relaxed text-dark">
            {t("impact.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("impact.paragraph1")}
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("impact.paragraph2")}
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max text-center">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-gold font-bold">
            {t("philosophy.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 leading-relaxed text-dark">
            {t("philosophy.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <p className="font-sans text-base md:text-lg leading-relaxed text-soft max-w-3xl mx-auto mb-16">
            {t("philosophy.description")}
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Star className="w-5 h-5 text-red mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-xl md:text-2xl text-dark mb-4">
                {t("philosophy.excellence.title")}
              </h3>
              <p className="font-sans text-base leading-relaxed text-soft">
                {t("philosophy.excellence.description")}
              </p>
            </div>

            <div className="text-center">
              <Star
                className="w-5 h-5 text-gold mx-auto mb-4"
                strokeWidth={1.5}
              />
              <h3 className="font-serif text-xl md:text-2xl text-dark mb-4">
                {t("philosophy.authenticity.title")}
              </h3>
              <p className="font-sans text-base leading-relaxed text-soft">
                {t("philosophy.authenticity.description")}
              </p>
            </div>

            <div className="text-center">
              <Star className="w-5 h-5 text-red mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-xl md:text-2xl text-dark mb-4">
                {t("philosophy.empowerment.title")}
              </h3>
              <p className="font-sans text-base leading-relaxed text-soft">
                {t("philosophy.empowerment.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Opportunities */}
      <section className="section-padding px-6 bg-dark">
        <div className="content-max max-w-4xl mx-auto">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-center text-gold font-bold">
            {t("perspectives.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 text-center text-off-white">
            {t("perspectives.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-xl md:text-2xl text-gold mb-6">
                {t("perspectives.challenges.title")}
              </h3>
              <p className="font-sans text-base md:text-lg leading-relaxed text-off-white opacity-90">
                {t("perspectives.challenges.description")}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl md:text-2xl text-gold mb-6">
                {t("perspectives.opportunities.title")}
              </h3>
              <p className="font-sans text-base md:text-lg leading-relaxed text-off-white opacity-90">
                {t("perspectives.opportunities.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="section-padding px-6 bg-off-white">
        <div className="content-max text-center">
          <span className="font-sans text-xs uppercase tracking-[0.4em] mb-6 block text-red font-bold">
            {t("future.label")}
          </span>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-10 leading-relaxed text-dark">
            {t("future.title")}
          </h2>

          <div className="w-24 h-0.5 mx-auto mb-12 bg-gold" />

          <div className="space-y-6 max-w-3xl mx-auto mb-16">
            <p className="font-serif text-lg md:text-xl italic leading-relaxed text-dark">
              &laquo;{t("future.quote")}&raquo;
            </p>

            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("future.paragraph1")}
            </p>

            <p className="font-sans text-base md:text-lg leading-relaxed text-soft">
              {t("future.paragraph2")}
            </p>
          </div>

          {/* Victoria Card */}
          <div className="flex justify-center">
            <article className="w-64 bg-white-pure shadow-subtle hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[3/4] bg-off-white relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-dark/5 flex items-center justify-center">
                    <span className="font-serif text-3xl text-dark/30">VG</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding px-6 bg-white-pure">
        <div className="content-max text-center">
          <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-10 max-w-3xl mx-auto text-dark">
            {t("cta.invitation")}
          </p>

          <div className="flex items-center justify-center gap-3 mb-10">
            <Star className="w-4 h-4 text-red fill-red" strokeWidth={1.5} />
            <span className="font-serif text-lg tracking-[0.2em] text-gold font-bold italic">
              {t("header.brand")}
            </span>
            <Star className="w-4 h-4 text-red fill-red" strokeWidth={1.5} />
          </div>

          <Link href="/" className="btn-red inline-block font-sans">
            {t("cta.button")}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-dark">
        <div className="content-max text-center">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-wider text-gold mb-4 block hover:opacity-80 transition-opacity"
          >
            {tFooter("logo")}
          </Link>

          {/* Contact info */}
          <div className="flex items-center justify-center gap-8 mb-5 flex-wrap">
            <a
              href="mailto:afwangola@gmail.com"
              className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
            >
              <Mail className="w-4 h-4 text-gold" strokeWidth={1.5} />
              afwangola@gmail.com
            </a>
            <a
              href="https://wa.me/244923588045"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
            >
              <MessageCircle className="w-4 h-4 text-gold" strokeWidth={1.5} />
              +244923588045
            </a>
            <a
              href="tel:+244951943483"
              className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
            >
              <Phone className="w-4 h-4 text-gold" strokeWidth={1.5} />
              +244951943483
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-5 mb-5">
            <a
              href="https://instagram.com/africafashionweekangola"
              target="_blank"
              rel="noopener noreferrer"
              className="text-off-white hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a
              href="https://facebook.com/africafashionweekangola"
              target="_blank"
              rel="noopener noreferrer"
              className="text-off-white hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a
              href="mailto:afwangola@gmail.com"
              className="text-off-white hover:text-gold transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Copyright */}
          <p className="font-sans text-xs text-off-white opacity-50 tracking-wide">
            © 2026{" "}
            <Link href="/" className="hover:text-gold transition-colors">
              {tFooter("copyright")}
            </Link>{" "}
            · {tFooter("location")} ·{" "}
            <a
              href="https://janicesouza.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              {tFooter("by")} Janice Souza
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
