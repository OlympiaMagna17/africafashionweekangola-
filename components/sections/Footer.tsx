"use client";

import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MessageCircle,
  Linkedin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer id="footer" className="py-10 px-6 bg-dark">
      <div className="content-max text-center">
        {/* Logo */}
        <p className="font-serif text-2xl tracking-wider text-gold mb-4">
          {t("logo")}
        </p>

        {/* Contacto en linea */}
        <div className="flex items-center justify-center gap-8 mb-5 flex-wrap">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
          >
            <Mail className="w-4 h-4 text-gold" strokeWidth={1.5} />
            {siteConfig.contact.email}
          </a>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
          >
            <MessageCircle className="w-4 h-4 text-gold" strokeWidth={1.5} />
            {siteConfig.contact.whatsapp}
          </a>
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="flex items-center gap-2 text-off-white hover:text-gold transition-colors text-sm tracking-wide"
          >
            <Phone className="w-4 h-4 text-gold" strokeWidth={1.5} />
            {siteConfig.contact.phone}
          </a>
        </div>

        {/* Redes sociales */}
        <div className="flex items-center justify-center gap-5 mb-5">
          <span className="text-off-white" aria-label="Facebook">
            <Facebook className="w-5 h-5" strokeWidth={1.5} />
          </span>
          <span className="text-off-white" aria-label="Instagram">
            <Instagram className="w-5 h-5" strokeWidth={1.5} />
          </span>
          <span className="text-off-white" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" strokeWidth={1.5} />
          </span>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-off-white hover:text-gold transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" strokeWidth={1.5} />
          </a>
        </div>

        {/* Copyright y credito */}
        <p className="font-sans text-xs text-off-white opacity-50 tracking-wide">
          © 2026{" "}
          <a
            href="https://janicesouza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold/80 transition-colors"
          >
            Janice Souza
          </a>
          {" "}- {t("allRightsReserved")}.
        </p>
      </div>
    </footer>
  );
}
