import css from "./CamperItem.module.css";
import { CamperListItem } from "../types/campers";
import Image from "next/image";

// 1. Временные тестовые данные для проверки вёрстки
const mockCamper: CamperListItem = {
  id: "1",
  name: "Mavericks",
  price: 8000,
  rating: 4.4,
  location: "Kyiv, Ukraine",
  description:
    "Embrace simplicity and freedom with the Mavericks panel truck...",
  form: "panel_van",
  length: "5.4m",
  width: "2.05m",
  height: "2.5m",
  tank: "90l",
  consumption: "10l/100km",
  transmission: "automatic",
  engine: "petrol",
  amenities: ["AC", "Kitchen"],
  coverImage: "/hero_1x.webp", // Положите любую картинку в public или укажите URL
  totalReviews: 2,
};

type Props = {
  camper?: CamperListItem;
};

export default function CamperItem({ camper }: Props) {
  return (
    <li className={css.camper_item}>
      <div className={css.camper_info}>
        <div className={css.camper_foto}>
          <Image
            src={camper?.coverImage || "/hero_1x.webp"}
            alt="foto camper"
            fill
            priority
          />
        </div>
        <div className={css.campers_describe}></div>
      </div>
      {/* camper */}
    </li>
  );
}
