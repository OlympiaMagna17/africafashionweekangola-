"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { locales } from "@/i18n";

const names = { pt: "Português", en: "English", fr: "Français" };

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <ul className="flex items-center">
      {locales.map((loc) => (
        <li key={loc}>
          <Link
            href={pathname}
            locale={loc}
            lang={loc}
            hrefLang={loc}
            aria-label={names[loc]}
            aria-current={locale === loc ? "true" : undefined}
            className="grid place-items-center h-11 px-2 text-[15px] uppercase hover:text-red transition-colors aria-[current=true]:font-bold"
          >
            {loc}
          </Link>
        </li>
      ))}
    </ul>
  );
}
