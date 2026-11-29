import css from "./CamperItem.module.css";
import { CamperListItem } from "../types/campers";
import Image from "next/image";
import Link from "next/link";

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
  // console.log(camper);
  return (
    <li className={css.camper_item}>
      <div className={css.camper_info}>
        <div className={css.camper_foto}>
          <Image
            src={camper?.coverImage || "/hero_1x.webp"}
            alt="foto camper"
            // width={219}
            // height={240}
            fill
            priority
          />
        </div>
        <div className={css.campers_describe}>
          <div className={css.campers_txtcontainer}>
            <div className={css.card_header}>
              <h3 className={css.card_title}>{camper?.name}</h3>
              <p className={css.card_price}>€{camper?.price}</p>
            </div>

            <div className={css.card_details}>
              <div className={css.item_title}>
                <Image
                  src="/star.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className={css.card_star}
                />
                <span>
                  {camper?.rating}({camper?.totalReviews} Reviews)
                </span>
              </div>
              {/* Блок локации */}
              <div className={css.item_location}>
                <Image
                  src="/map.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className={css.card_locate}
                />
                <span>{camper?.location}</span>
              </div>
            </div>
            {/* {card describe} */}
            <div className={css.card_describe}>{camper?.description}</div>
            <ul className={css.badges_list}>
              <li className={css.badge_item}>
                <Image
                  src="/fuel.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span className={css.badge_text}>{camper?.engine}</span>
              </li>

              <li className={css.badge_item}>
                <Image
                  src="/transmission.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span className={css.badge_text}>{camper?.transmission}</span>
              </li>

              <li className={css.badge_item}>
                <Image
                  src="/van.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span>{camper?.form}</span>
              </li>
            </ul>
            <Link
              href={`/catalogPage/${camper?.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className={css.show_more_btn}
            >
              Show more
            </Link>
          </div>
        </div>
      </div>
      {/* camper */}
    </li>
  );
}
