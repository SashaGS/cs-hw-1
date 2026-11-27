import css from "./Catalog.module.css";
import Container from "../Container/Container";
import Image from "next/image";

export default function Catalog() {
  return (
    <Container className={css.catalog}>
      <div className={css["catalog_filter--left"]}>
        <div className={css.catalog_location}>
          <label htmlFor="location-input" className={css.location_lable}>
            Location
          </label>

          <div className="location_wraper">
            <Image
              src="/map.svg"
              width={20}
              height={20}
              alt="map"
              className={css.location_icon}
            />
            <input
              id="location-input"
              type="text"
              className={css.location_input}
              defaultValue="Kyev"
              placeholder="City"
            />
          </div>
        </div>
      </div>
      <div className={css["catalog_camplist--right"]}></div>
      Here catalog
    </Container>
  );
}
