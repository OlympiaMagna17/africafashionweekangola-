"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";

type LocaleType = "pt" | "en" | "fr";

const flags: Record<LocaleType, { label: string; svg: React.ReactNode }> = {
  pt: {
    label: "Portugues",
    svg: (
      <svg viewBox="0 0 30 20" className="w-5 h-3.5">
        {/* Portugal flag - green and red */}
        <rect width="12" height="20" fill="#006600" />
        <rect x="12" width="18" height="20" fill="#FF0000" />
        {/* Simplified emblem circle */}
        <circle cx="12" cy="10" r="4" fill="#FFCC00" />
        <circle cx="12" cy="10" r="3" fill="#FF0000" />
        <circle cx="12" cy="10" r="2" fill="#FFFFFF" />
      </svg>
    ),
  },
  en: {
    label: "English",
    svg: (
      <svg viewBox="0 0 30 20" className="w-5 h-3.5">
        {/* UK flag - Union Jack */}
        <rect width="30" height="20" fill="#012169" />
        {/* White diagonals */}
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
        {/* Red diagonals */}
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
        {/* White cross */}
        <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
        {/* Red cross */}
        <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3" />
      </svg>
    ),
  },
  fr: {
    label: "Francais",
    svg: (
      <svg viewBox="0 0 30 20" className="w-5 h-3.5">
        {/* France flag - blue, white, red vertical stripes */}
        <rect width="10" height="20" fill="#002395" />
        <rect x="10" width="10" height="20" fill="#FFFFFF" />
        <rect x="20" width="10" height="20" fill="#ED2939" />
      </svg>
    ),
  },
};

export function LanguageSwitcher() {
  const locale = useLocale() as LocaleType;
  const pathname = usePathname();

  const locales: LocaleType[] = ["pt", "en", "fr"];

  return (
    <div className="flex items-center gap-2">
      {locales.map((loc) => {
        const isActive = locale === loc;
        return (
          <Link
            key={loc}
            href={pathname}
            locale={loc}
            className={`flex items-center justify-center rounded overflow-hidden transition-all duration-200 hover:scale-110 ${
              isActive
                ? "ring-1 ring-gold ring-offset-1 ring-offset-dark opacity-100"
                : "opacity-70 hover:opacity-100"
            }`}
            aria-label={flags[loc].label}
            aria-current={isActive ? "true" : undefined}
          >
            {flags[loc].svg}
          </Link>
        );
      })}
    </div>
  );
}
