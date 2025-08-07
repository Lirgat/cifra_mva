import { useEffect, useState, type FC } from "react";
import styles from "./Header.module.css";
import mvaLogo from "../../assets/img/Логотип. Вектор. МВА RU.svg";
import type { JSX } from "@emotion/react/jsx-runtime";
import ButtonCall from "../Button/Button";
import priority from "../../assets/img/logo-color.svg";

const Header: FC = (): JSX.Element => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""} ${
        isVisible ? styles.show : styles.hide
      }`}
    >
      <img className={styles.logo} src={mvaLogo} alt="Логотип МВА" />
      <nav className={styles.nav}>
        <a className={styles.links} href="#about">
          О кафедре
        </a>
        <a className={styles.links} href="#for">
          Для кого
        </a>
        <a className={styles.links} href="#programs">
          Программы
        </a>
      </nav>
      <div className={styles.buttonCallWrapper}>
        <ButtonCall />
      </div>
      <img className={styles.priority} src={priority} alt="Приоритет 2030" />
    </header>
  );
};

export default Header;