import css from "./Header.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className={css.header}>
      <div className={css.header_container}>
        <Link href="/">
          <div className={css.header_logo}>
            <Image
              src="/Logo.svg"
              fill
              // width={136}
              // height={16}
              alt="TravelTrucks"
              priority
            />
          </div>
        </Link>
        <nav className={css.header_nav}>
          <ul className={css["header_nav-list"]}>
            <li className={css.nav_item}>
              <Link href="/" className={css.header_nav_link}>
                Home
              </Link>
            </li>
            <li className={css.nav_item}>
              <Link href="/catalogPage" className={css.header_nav_link}>
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
