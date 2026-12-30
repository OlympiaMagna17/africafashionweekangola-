import type { ReactNode } from "react";

/** Candidaturas: una línea discreta, el título a un lado y un único enlace al otro. */
export function InviteStrip({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-dark/15 py-8 lg:py-9">
      <div className="wrap flex flex-col sm:flex-row sm:items-center justify-between gap-x-10 gap-y-2">
        <h2 className="display t-sub italic">{title}</h2>
        {children}
      </div>
    </section>
  );
}
