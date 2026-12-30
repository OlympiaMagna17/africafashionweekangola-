import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { siteConfig } from "@/lib/site";
import { formatPhone } from "@/lib/phone";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const { email, whatsapp, phone } = siteConfig.contact;
  const { instagram, linkedin } = siteConfig.socials;
  const socials = [
    { label: "Instagram", href: instagram },
    { label: "LinkedIn", href: linkedin },
  ];
  const link = "inline-flex items-center min-h-11 slate-link";

  return (
    <footer id="footer" className="on-slate border-t border-white-pure/50 pt-10 lg:pt-12 pb-6">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-x-12 gap-y-4">
          <p className="display t-sub text-gold whitespace-nowrap">{t("logo")}</p>
          <div className="flex flex-col xl:flex-row items-center lg:max-xl:items-end gap-x-10">
            <ul className="flex flex-col sm:flex-row items-center gap-x-10">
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
            <ul className="flex items-center gap-x-10">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 lg:mt-8 pt-4 border-t border-white-pure/50 flex flex-col lg:flex-row items-center justify-between gap-x-10 gap-y-1 text-[17px] max-lg:text-center">
          <p>
            © 2026 {t("copyright")}. {t("allRightsReserved")}.
          </p>
          <p>
            {t("credit")}{" "}
            <a
              href="https://janicesouza.com/sobre-janice"
              target="_blank"
              rel="noopener"
              className="credit inline-flex max-sm:flex max-sm:w-fit max-sm:mx-auto max-sm:mt-2 items-center min-h-11 whitespace-nowrap"
            >
              Janice Souza
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
