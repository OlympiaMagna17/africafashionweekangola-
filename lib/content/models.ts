export interface Model {
  id: string;
  name: string;
  group: "women" | "men";
  /** Foto vertical 3:4, en blanco y negro */
  photo: string;
}

// PARA AÑADIR UN MODELO
// 1. Guardar en public/modelos/ la foto vertical 3:4, en blanco y negro (webp, 900 px de ancho).
// 2. Añadir aquí su línea, en cualquier sitio: cada grupo sale por orden alfabético, y el
//    de hombres aparece solo cuando llega el primero.
//
//   { id: "nombre-apellido", name: "", group: "men", photo: "/modelos/nombre-apellido.webp" },
const list: Model[] = [
  { id: "lauriela-martins", name: "Lauriela Martins", group: "women", photo: "/modelos/lauriela-martins.webp" },
  { id: "marisa-goncalves", name: "Marisa Gonçalves", group: "women", photo: "/modelos/marisa-goncalves.webp" },
  { id: "tatiana-manuel", name: "Tatiana Manuel", group: "women", photo: "/modelos/tatiana-manuel.webp" },
];

const byName = (a: Model, b: Model) => a.name.localeCompare(b.name, "pt");

export const modelGroups = (["women", "men"] as const)
  .map((id) => ({ id, models: list.filter(({ group }) => group === id).sort(byName) }))
  .filter(({ models }) => models.length > 0);
