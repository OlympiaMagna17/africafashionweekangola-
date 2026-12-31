import type { ReactNode } from "react";

/**
 * Una escena por marca, en Patrocinadores y Parcerias: su imagen en un recuadro con el color de la cabecera
 * (o el del propio logo, si es oscuro) y al lado el texto. Van dentro de una misma lista; en las pares el recuadro pasa a la derecha.
 */
export function Scene({ figure, background, children }: { figure: ReactNode; background?: string; children: ReactNode }) {
  return (
    <li className="group grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
      <div className="lg:col-span-7 lg:group-even:order-2 grid place-items-center bg-off-white border border-dark/15 px-8 sm:px-14 py-16 lg:py-24" style={{ backgroundColor: background }}>
        {figure}
      </div>
      <div className="lg:col-span-5">
        <span className="block w-20 h-1 bg-red mb-7 lg:mb-9" />
        {children}
      </div>
    </li>
  );
}
