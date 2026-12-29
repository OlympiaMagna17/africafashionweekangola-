import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { siteConfig } from "@/lib/site";
import { formatPhone } from "@/lib/phone";

export async function ContactContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const { email, whatsapp, phone } = siteConfig.contact;

  const channels = [
    { label: t("info.email"), value: email, href: `mailto:${email}` },
    { label: t("info.whatsapp"), value: formatPhone(whatsapp), href: `https://wa.me/${whatsapp.replace("+", "")}` },
    { label: t("info.phone"), value: formatPhone(phone), href: `tel:${phone}` },
  ];
  const socials = [
    { label: "Instagram", href: siteConfig.socials.instagram },
    { label: "Facebook", href: siteConfig.socials.facebook },
    { label: "LinkedIn", href: "https://linkedin.com/company/africafashionweekangola" },
  ];
  const external = (href: string) =>
    href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <>
      <section className="pb-20 lg:pb-28">
        <div className="wrap grid lg:grid-cols-12 gap-y-8 lg:gap-x-16">
          <div className="lg:col-span-6 space-y-5 text-lg lg:text-xl leading-relaxed">
            <p>
              {t("intro.paragraph1Before")}
              {t("intro.paragraph1Highlight")}
              {t("intro.paragraph1After")}
            </p>
            <p>{t("intro.paragraph2")}</p>
          </div>
          <p className="display t-quote lg:col-span-6">{t("intro.paragraph3")}</p>
        </div>
      </section>

      <section className="band bg-dark text-off-white">
        <div className="wrap">
          <h2 className="rubric mb-4 lg:mb-6">{t("info.label")}</h2>
          <ul>
            {channels.map(({ label, value, href }) => (
              <li key={label} className="border-b border-off-white/25">
                <a
                  href={href}
                  {...external(href)}
                  className="grid lg:grid-cols-[180px_1fr] items-baseline gap-y-1 py-6 lg:py-8 hover:text-gold transition-colors"
                >
                  <span>{label}</span>
                  <span className="display text-[clamp(1.65rem,4.6vw,4.2rem)] whitespace-nowrap">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="rubric">{t("social.label")}</h2>
          <p className="text-lg lg:text-xl mb-8">{t("social.followUs")}</p>
          <ul className="flex flex-wrap gap-x-12 lg:gap-x-20 gap-y-4">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href} {...external(href)} className="link display inline-block text-[clamp(2.2rem,4.6vw,4.2rem)]">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
