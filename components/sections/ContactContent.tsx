"use client";

import {
  Mail,
  MessageCircle,
  Phone,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site";

export function ContactContent() {
  const t = useTranslations("contact");

  return (
    <section className="py-20 md:py-28 px-6 bg-off-white">
      <div className="content-max max-w-3xl mx-auto">
        {/* Introduction text */}
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-base md:text-lg text-text-soft leading-relaxed mb-4">
            {t("intro.paragraph1Before")}
            <span className="text-gold font-medium">{t("intro.paragraph1Highlight")}</span>
            {t("intro.paragraph1After")}
          </p>
          <p className="font-sans text-base md:text-lg text-text-soft leading-relaxed mb-4">
            {t("intro.paragraph2")}
          </p>
          <p className="font-serif text-lg md:text-xl text-dark italic tracking-wide">
            {t("intro.paragraph3")}
          </p>
        </div>

        {/* Contact information */}
        <div className="mb-16 md:mb-20">
          <h2 className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-8 text-center">
            {t("info.label")}
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            {/* Email */}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-3 text-dark hover:opacity-80 transition-opacity"
            >
              <span className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <Mail className="w-5 h-5 text-dark" strokeWidth={2.5} />
              </span>
              <span className="font-sans text-sm tracking-wide">
                {siteConfig.contact.email}
              </span>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-dark hover:opacity-80 transition-opacity"
            >
              <span className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-dark" strokeWidth={2.5} />
              </span>
              <span className="font-sans text-sm tracking-wide">
                {siteConfig.contact.whatsapp}
              </span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-3 text-dark hover:opacity-80 transition-opacity"
            >
              <span className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <Phone className="w-5 h-5 text-dark" strokeWidth={2.5} />
              </span>
              <span className="font-sans text-sm tracking-wide">
                {siteConfig.contact.phone}
              </span>
            </a>
          </div>
        </div>

        {/* Social media */}
        <div>
          <h2 className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-8 text-center">
            {t("social.label")}
          </h2>

          <p className="font-sans text-base text-text-soft text-center mb-8">
            {t("social.followUs")}
          </p>

          <div className="flex items-center justify-center gap-6">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-dark flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-gold" strokeWidth={2.5} />
            </a>

            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-dark flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-gold" strokeWidth={2.5} />
            </a>

            <a
              href="https://linkedin.com/company/africafashionweekangola"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-dark flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-gold" strokeWidth={2.5} />
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="w-14 h-14 rounded-full bg-dark flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="Email"
            >
              <Mail className="w-6 h-6 text-gold" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
