import css from "./Details.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import { CamperListItem } from "../types/campers";

interface PropsCamp {
  camper: CamperListItem;
}

export default function Details({ camper }: PropsCamp) {
  const { gallery } = camper;
  return (
    <Container className={css.detail_camper}>
      <div className={css.main_container}>
        <div className={css.image_left}>
          <div className={css.main_image}>
            {camper.gallery?.[0]?.original && (
              <Image
                src={gallery?.[0].original || ""}
                alt={camper.name}
                fill
                priority
              />
            )}
          </div>
          <ul className={css.gallery_list}>
            {gallery?.map(item => (
              <li key={item.id} className={css.gallery_item}>
                <Image src={item.thumb} alt={camper.name} fill priority />
              </li>
            ))}
          </ul>
        </div>
        <div className={css.info_right}></div>
      </div>
    </Container>
  );
}
