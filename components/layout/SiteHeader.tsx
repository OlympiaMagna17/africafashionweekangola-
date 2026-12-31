"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { VictoriaSign } from "@/components/ui/VictoriaSign";
import { LanguageSwitcher } from "./LanguageSwitcher";

const items = [
  { href: "/designers", key: "designers" },
  { href: "/modelos", key: "models" },
  { href: "/beleza-e-musica", key: "beauty" },
  { href: "/patrocinadores", key: "sponsors" },
  { href: "/media-partners", key: "media" },
  { href: "/parcerias", key: "partnerships" },
  { href: "/contacto", key: "contact" },
] as const;

/** En la portada, AFWA aparece en el menú cuando la cabecera grande ya no se ve. */
const MAST_GONE = 320;

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > MAST_GONE);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const showName = !isHome || scrolled;

  return (
    <header className="sticky top-0 z-50 bg-off-white border-b border-dark/20">
      <div className="wrap h-(--head) flex items-center gap-2 lg:gap-10 xl:max-[1359px]:gap-6">
        <VictoriaSign onLight className="sign-plate text-[21px] max-[389px]:text-[18px] max-[345px]:text-[15px] lg:text-[25px]" />

        <Link
          href="/"
          aria-label={t("home")}
          tabIndex={showName ? undefined : -1}
          className={`max-lg:hidden display text-red text-[40px] xl:max-[1359px]:text-[34px] font-extrabold leading-none transition-opacity duration-300 ${
            showName ? "" : "opacity-0 pointer-events-none"
          }`}
        >
          AFWA
        </Link>

        <nav className="hidden xl:block ml-auto">
          {/* Siete entradas: más juntas hasta que la cabecera llega a su ancho completo */}
          <ul className="flex items-center gap-6 max-[1359px]:gap-5">
            {items.map(({ href, key }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="inline-flex items-center h-11 whitespace-nowrap text-base font-medium hover:text-red transition-colors aria-[current=page]:text-red"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-xl:ml-auto flex items-center gap-1">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={t("menu")}
            aria-expanded={open}
            className="xl:hidden grid place-items-center w-11 h-11 -mr-2.5 cursor-pointer"
          >
            {open ? <X className="w-7 h-7" strokeWidth={1.5} /> : <Menu className="w-7 h-7" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="xl:hidden absolute inset-x-0 top-full h-[calc(100dvh-var(--head))] overflow-auto bg-off-white border-t border-dark/20">
          <ul className="wrap py-6">
            {[{ href: "/", key: "home" } as const, ...items].map(({ href, key }) => (
              <li key={href} className="border-b border-dark/20">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="display block py-5 text-4xl aria-[current=page]:text-red"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
