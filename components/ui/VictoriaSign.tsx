"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";

const STAR = "50,2 61.8,37.6 98.6,38.2 69.1,60.4 79.4,95.8 50,74.6 20.6,95.8 30.9,60.4 1.4,38.2 38.2,37.6";

function Star() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={STAR} />
    </svg>
  );
}

interface VictoriaSignProps {
  /** Tamaño del nombre: text-[…]. El resto es proporcional. */
  className?: string;
  onLight?: boolean;
}

/** Logo de Victoria Models. Las estrellas solo existen aquí, y pequeñas. */
export function VictoriaSign({ className = "", onLight = false }: VictoriaSignProps) {
  const t = useTranslations("nav");
  return (
    <Link href="/victoria" className={`sign ${onLight ? "sign-on-light" : ""} ${className}`}>
      <span className="sign-label not-italic">{t("organization")}</span>
      <span className="sign-row">
        <Star />
        <span className="sign-name">VICTORIA</span>
        <Star />
      </span>
      <span className="sign-models">Models</span>
    </Link>
  );
}
