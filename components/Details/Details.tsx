import css from "./Details.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import { CamperListItem } from "../types/campers";

interface PropsCamp {
  camper: CamperListItem;
}

export default function Details({ camper }: PropsCamp) {
  const { gallery, amenities } = camper;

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
        <div className={css.detail_ifno_right}>
          <div className={css.detail_wraper_content}>
            <div className={css.detail_header_rating}>
              <h3 className={css.detail_right_title}>{camper.name}</h3>
              <div className={css.detail_rew_wraper}>
                <div className={css.detail_rating_wrap}>
                  <Image src="/star.svg" alt="" width={16} height={16} />
                  <span className={css.detail_rating}>
                    {camper.rating} ({camper.totalReviews} Reviews)
                  </span>
                </div>
                <div className={css.detail_location}>
                  <Image
                    src="/map.svg"
                    alt=""
                    width={16}
                    height={16}
                    className={css.detail_map}
                  />
                  <span className={css.detail_location_text}>
                    {camper.location}
                  </span>
                </div>
              </div>
              <div className={css.detail_price}>€{camper.price}</div>
              <div className={css.description_text}>{camper.description}</div>
            </div>
            <div className={css.vehicle_detail}>
              <p className={css.vehicle_detail_title}>Vehicle details</p>
              <ul className={css.vehicle_badges_list}>
                {amenities?.map(item => (
                  <li key={item} className={css.vehicle_badges_item}>
                    {item}
                  </li>
                ))}
              </ul>
              <hr className={css.vehicle_badges_line} />
              <ul className={css.vehicle_info_list}>
                <li className={css.vehicle_info_item}>
                  <span>Form</span>
                  <span>{camper.form}</span>
                </li>
                <li className={css.vehicle_info_item}>
                  <span>Length</span>
                  <span>{camper.length}</span>
                </li>
                <li className={css.vehicle_info_item}>
                  <span>Width</span>
                  <span>{camper.width}</span>
                </li>
                <li className={css.vehicle_info_item}>
                  <span>Height</span>
                  <span>{camper.height}</span>
                </li>
                <li className={css.vehicle_info_item}>
                  <span>Tank</span>
                  <span>{camper.tank}</span>
                </li>
                <li className={css.vehicle_info_item}>
                  <span>Consumption</span>
                  <span>{camper.consumption}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className={css.vehicle_reviewes_container}>
        <p className={css.vehicle_reviewes_title}>Reviews</p>
        <div className={css.review_block_container}></div>
      </div>
    </Container>
  );
}
