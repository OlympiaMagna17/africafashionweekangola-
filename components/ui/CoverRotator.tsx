"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";

export interface Cover {
  id: string;
  name: string;
  role: string;
  photo: string;
}

const SECONDS = 4.5;

/** Un estilista o profesional distinto en portada cada pocos segundos, con botón para pararlo. */
export function CoverRotator({ covers }: { covers: Cover[] }) {
  const t = useTranslations("hero");
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCurrent((n) => (n + 1) % covers.length), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [playing, covers.length]);

  const { id, name, role } = covers[current];
  const Icon = playing ? Pause : Play;

  return (
    <figure className="cover-figure">
      <Link href={`/designers#${id}`} className="cover-photo" tabIndex={-1} aria-hidden="true">
        {covers.map((cover, index) => (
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
        <Link href={`/designers#${id}`} className="group block">
          <span className="display t-3 block group-hover:underline decoration-1 underline-offset-4">{name}</span>
          <span className="block text-base mt-1">{role}</span>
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
