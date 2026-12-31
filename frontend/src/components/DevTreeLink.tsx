import { CSS } from "@dnd-kit/utilities";
import type { SocialNetwork } from "../types"
import { useSortable } from "@dnd-kit/sortable";

type DevTreeLinkProps = {
    link: SocialNetwork;
}
const DevTreeLink = ( { link } : DevTreeLinkProps ) => {

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: link.id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }
  return (
    <li 
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white px-5 py-2 flex items-center rounded-lg"
    >
      <div className="w-12 aspect-square bg-cover" style={ { backgroundImage: `url('/social/icon_${link.name}.svg')` } }></div>
      <p className="capitalize">Visita mi: <span className="font-bold">{link.name}</span></p>
    </li>
  )
}

export default DevTreeLink