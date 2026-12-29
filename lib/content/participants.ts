import { designers as designerList, type Designer } from "@/lib/content/designers";
import { team as teamList } from "@/lib/content/team";

// Orden de los participantes, fijado a mano: el de las portadas y el de la página
// de designers, donde cada grupo lo sigue en su sección. Quien no esté en la lista
// sale al final.
const ORDER = [
  "nana-tamakloe",
  "isa-silva",
  "xizoro",
  "djni",
  "alda-duarte",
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
export const participants = inOrder([...designerList, ...teamList]);
