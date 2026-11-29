import { CamperListItem } from "../types/campers";
import CamperItem from "../CamperItem/CamperItem";
import css from "./Camper.module.css";

type PropList = {
  camperlist: CamperListItem[];
};

export default function CamperList({ camperlist }: PropList) {
  return (
    <ul className={css.camper_list}>
      {camperlist.map(camper => (
        <CamperItem key={camper.id} camper={camper} />
      ))}
    </ul>
  );
}
