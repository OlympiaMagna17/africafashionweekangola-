import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { siteConfig } from "@/lib/site";
import { formatPhone } from "@/lib/phone";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const { email, whatsapp, phone } = siteConfig.contact;
  const link = "inline-flex items-center min-h-11 hover:text-gold transition-colors";

  return (
    <footer id="footer" className="bg-ink text-off-white pt-10 lg:pt-12 pb-6">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-x-12 gap-y-4">
          <p className="display t-3 text-gold">{t("logo")}</p>
          <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-10">
            <li>
              <a href={`mailto:${email}`} className={link}>
                {email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${whatsapp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                WhatsApp {formatPhone(whatsapp)}
              </a>
            </li>
            <li>
              <a href={`tel:${phone}`} className={link}>
                {formatPhone(phone)}
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-6 lg:mt-8 pt-4 border-t border-off-white/20 flex flex-col lg:flex-row items-center justify-between gap-x-10 gap-y-1 text-base max-lg:text-center">
          <p>
            © 2026 {t("copyright")}. {t("allRightsReserved")}.
          </p>
          <p>
            {t("credit")}{" "}
            <a
              href="https://janicesouza.com/sobre-janice"
              target="_blank"
              rel="noopener"
              className="credit inline-flex items-center min-h-11 whitespace-nowrap"
            >
              Janice Souza
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
