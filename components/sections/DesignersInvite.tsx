import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n";
import { siteConfig } from "@/lib/site";
import { InviteStrip } from "@/components/ui/InviteStrip";

// Invitación a presentar candidatura: WhatsApp con el mensaje ya escrito.
export async function DesignersInvite({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "designers.invite" });
  const number = siteConfig.contact.whatsapp.replace("+", "");

  return (
    <InviteStrip title={t("title")}>
      <a
        href={`https://wa.me/${number}?text=${encodeURIComponent(t("message"))}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link inline-flex items-center min-h-11"
      >
        {t("cta")}
      </a>
    </InviteStrip>
  );
}
