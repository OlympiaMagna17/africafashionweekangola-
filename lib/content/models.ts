export interface Model {
  id: string;
  name: string;
  /** Foto vertical 3:4 */
  photo: string;
}

// PARA AÑADIR UN MODELO
// 1. Guardar en public/modelos/ la foto vertical 3:4 (webp, 900 px de ancho).
// 2. Añadir aquí su línea. Salen en el orden de esta lista.
//
//   { id: "nombre-apellido", name: "", photo: "/modelos/nombre-apellido.webp" },
export const models: Model[] = [
  { id: "lauriela-martins", name: "Lauriela Martins", photo: "/modelos/lauriela-martins.webp" },
  { id: "marisa-goncalves", name: "Marisa Gonçalves", photo: "/modelos/marisa-goncalves.webp" },
  { id: "tatiana-manuel", name: "Tatiana Manuel", photo: "/modelos/tatiana-manuel.webp" },
];
