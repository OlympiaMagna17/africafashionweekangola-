import { designers as designerList, type Designer } from "@/lib/content/designers";
import { team as teamList } from "@/lib/content/team";

// Orden de los participantes, fijado a mano: el de las portadas y el de las páginas
// de designers y de belleza y música, donde cada grupo lo sigue. Quien no esté en la lista
// sale al final.
const ORDER = [
  "nana-tamakloe",
  "isa-silva",
  "xizoro",
  "djni",
  "alda-duarte",
  "paulo-alves",
  "tadeu-ariclenes",
  "rui-lopes",
  "analoyd",
  "jofre-cardoso",
  "wilfi-lemos",
  "evalina",
];

const position = ({ id }: Designer) => {
  const index = ORDER.indexOf(id);
  return index === -1 ? ORDER.length : index;
};

const inOrder = (people: Designer[]) => [...people].sort((a, b) => position(a) - position(b));

export const designers = inOrder(designerList);
export const team = inOrder(teamList);
/** Dirección de la ficha de cada participante: la página de su grupo. */
export const profileHref = (id: string) =>
  `${teamList.some((person) => person.id === id) ? "/beleza-e-musica" : "/designers"}#${id}`;

export const participants = inOrder([...designerList, ...teamList]);
