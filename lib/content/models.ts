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
  { id: "daniela-soares", name: "Daniela Soares", group: "women", photo: "/modelos/daniela-soares.webp" },
  { id: "helena-yasady", name: "Helena Yasady", group: "women", photo: "/modelos/helena-yasady.webp" },
  { id: "imanni-da-silva", name: "Imanni da Silva", group: "women", photo: "/modelos/imanni-da-silva.webp" },
  { id: "jorgina-mambo", name: "Jorgina Mambo", group: "women", photo: "/modelos/jorgina-mambo.webp" },
  { id: "seomara-rocha", name: "Seomara Rocha", group: "women", photo: "/modelos/seomara-rocha.webp" },
  { id: "tatiana-francisco", name: "Tatiana Francisco", group: "women", photo: "/modelos/tatiana-francisco.webp" },
  { id: "irondina-sobral", name: "Irondina Sobral", group: "women", photo: "/modelos/irondina-sobral.webp" },
  { id: "leandra-ndeuyeke", name: "Leandra Ndeuyeke", group: "women", photo: "/modelos/leandra-ndeuyeke.webp" },
  { id: "laurinda-mussenga", name: "Laurinda Mussenga", group: "women", photo: "/modelos/laurinda-mussenga.webp" },
  { id: "whitney-chicongo", name: "Whitney Chicongo", group: "women", photo: "/modelos/whitney-chicongo.webp" },
  { id: "yara-perigueiro", name: "Yara Perigueiro", group: "women", photo: "/modelos/yara-perigueiro.webp" },
  { id: "dezirre-lumana", name: "Dezirre Lumana", group: "men", photo: "/modelos/dezirre-lumana.webp" },
  { id: "jair-traca", name: "Jair Traça", group: "men", photo: "/modelos/jair-traca.webp" },
  { id: "kiary-armando", name: "Kiary Armando", group: "men", photo: "/modelos/kiary-armando.webp" },
  { id: "manuel-delgado", name: "Manuel Delgado", group: "men", photo: "/modelos/manuel-delgado.webp" },
  { id: "pedro-armada", name: "Pedro Armada", group: "men", photo: "/modelos/pedro-armada.webp" },
];

const byName = (a: Model, b: Model) => a.name.localeCompare(b.name, "pt");

export const modelGroups = (["women", "men"] as const)
  .map((id) => ({ id, models: list.filter(({ group }) => group === id).sort(byName) }))
  .filter(({ models }) => models.length > 0);
