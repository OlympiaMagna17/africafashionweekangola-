import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { siteConfig } from "@/lib/site";

// Invitación a presentar candidatura: WhatsApp o correo con el mensaje ya escrito.
export async function DesignersInvite({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers.invite" });
  const { email, whatsapp } = siteConfig.contact;
  const message = encodeURIComponent(t("message"));
  const subject = encodeURIComponent(t("subject"));

  return (
    <section className="py-20 md:py-28 px-6 bg-white-pure">
      <div className="relative max-w-4xl mx-auto">
        <div
          className="absolute inset-0 border border-gold translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4"
          aria-hidden="true"
        />
        <div className="relative bg-off-white px-6 py-14 md:px-16 md:py-20 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-dark font-semibold mb-6">
            {t("label")}
          </p>
          <h2 className="font-serif italic text-3xl md:text-4xl lg:text-5xl text-dark leading-tight text-balance mb-6">
            {t("title")}
          </h2>
          <p className="font-sans text-base md:text-lg text-soft leading-relaxed max-w-xl mx-auto mb-10 text-pretty">
            {t("text")}
          </p>
          <a
            href={`https://wa.me/${whatsapp.replace("+", "")}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-gold text-dark hover:bg-dark hover:text-off-white transition-colors duration-300 px-3 sm:px-7 py-4 font-sans text-[15px] sm:text-base font-medium"
          >
            <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {t("cta")}
          </a>
          <p className="mt-6">
            <a
              href={`mailto:${email}?subject=${subject}&body=${message}`}
              className="font-sans text-base text-dark underline decoration-gold decoration-1 underline-offset-8 hover:decoration-2"
            >
              {t("email")}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
