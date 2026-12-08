"use client";
import css from "./Details.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import { CamperListItem } from "../types/campers";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSingleCampersReviws } from "@/app/lib/api/api";
import BookingForm from "../BookingForm/BookingForm";

interface PropsCamp {
  camper: CamperListItem;
}

export default function Details({ camper }: PropsCamp) {
  const { gallery, amenities } = camper;
  const [activeIndex, setActiveIndex] = useState(0);

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["camper-reviews", camper.id],
    queryFn: () => getSingleCampersReviws(camper.id),
    enabled: !!camper.id,
  });
  console.log("CAMPER ID:", camper.id, "REVIEWS DATA:", reviews);

  return (
    // console.log(reviews);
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
        <div className={css.review_block_container}>
          <div className={css.review_left_block}>
            {isLoading ? (
              <p>Loading reviews...</p>
            ) : (
              <ul className={css.reviews_list}>
                {reviews.map(review => (
                  <li key={review.id} className={css.review_card}>
                    <div className={css.wraper_image_review}>
                      <div className={css.review_image_person}>
                        {review.reviewer_name[0].toUpperCase()}
                      </div>
                      <div className={css.review_person}>
                        {review.reviewer_name}
                        <div className={css.reveiw_stars}>
                          {[1, 2, 3, 4, 5].map(star => (
                            <Image
                              key={star}
                              src={
                                star <= review.reviewer_rating
                                  ? "/star.svg"
                                  : "/gray_star.svg"
                              }
                              alt=""
                              width={16}
                              height={16}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className={css.review_comment}>{review.comment}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={css.reveiw_form_right}>
            <BookingForm />
          </div>
        </div>
      </div>
    </Container>
  );
}
