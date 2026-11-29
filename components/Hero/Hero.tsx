import css from "./Hero.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    // <Container>
    <div className={css.hero_image_container}>
      <Image
        src={"/hero_1x.webp"}
        alt="Camper image"
        fill
        priority
        style={{ zIndex: 0 }}
      />

      <div className={css.hero_content}>
        <h2 className={css.hero_title}>Campers of your dreams</h2>
        <h3 className={css.hero_subtitle}>
          You can find everything you want in our catalog
        </h3>
        {/* <div className={css.hero_button}> */}
        <Link href={"/catalogPage"} className={css.hero_button}>
          Viwe now
        </Link>
        {/* </div> */}
      </div>
    </div>

    // </Container>
  );
}
