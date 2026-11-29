import { CamperListItem } from "../types/campers";
import CamperItem from "../CamperItem/CamperItem";

type PropList = {
  camperlist: CamperListItem[];
};

export default function CamperList({ camperlist }: PropList) {
  return (
    <ul>
      {camperlist.map(camper => (
        <CamperItem key={camper.id} camper={camper} />
      ))}
    </ul>
  );
}
