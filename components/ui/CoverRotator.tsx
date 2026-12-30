"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";

export interface Cover {
  id: string;
  href: string;
  name: string;
  role: string;
  photo: string;
}

const SECONDS = 4.5;

/** Un estilista o profesional distinto en portada cada pocos segundos, con botón para pararlo. */
export function CoverRotator({ covers }: { covers: Cover[] }) {
  const t = useTranslations("hero");
  // Cuántas veces ha cambiado la portada: cada foto se pide un turno antes de salir, no todas de golpe.
  const [turn, setTurn] = useState(0);
  const current = turn % covers.length;
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTurn((n) => n + 1), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const { href, name, role } = covers[current];
  const Icon = playing ? Pause : Play;

  return (
    <figure className="cover-figure">
      <Link href={href} className="cover-photo" tabIndex={-1} aria-hidden="true">
        {covers.slice(0, turn + 2).map((cover, index) => (
          <Image
            key={cover.id}
            src={cover.photo}
            alt=""
            fill
            unoptimized
            priority={index === 0}
            data-on={index === current}
            className="object-cover"
          />
        ))}
      </Link>
      <figcaption className="cover-caption">
        <Link href={href} className="group block">
          <span className="display t-sub block group-hover:underline decoration-1 underline-offset-4">{name}</span>
          <span className="block text-[17px] mt-1">{role}</span>
        </Link>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={t(playing ? "pause" : "play")}
          className="shrink-0 grid place-items-center w-11 h-11 rounded-full border border-current cursor-pointer hover:text-gold transition-colors"
        >
          <Icon className="w-4 h-4" strokeWidth={1.75} fill="currentColor" />
        </button>
      </figcaption>
    </figure>
  );
}
