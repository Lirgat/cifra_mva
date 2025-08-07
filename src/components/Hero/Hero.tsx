import type { JSX } from "@emotion/react/jsx-runtime";
import type { FC } from "react";
import { useEffect, useRef } from "react";
import mvaLogo from "../../assets/img/Логотип. Вектор. МВА RU.svg";
import styles from "./Hero.module.css";
import ButtonCall from "../Button/Button";

const Hero: FC = (): JSX.Element => {
  const infoWrapperRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === infoWrapperRef.current) {
              entry.target.classList.add(styles.slideInLeft);
            } else if (entry.target === logoRef.current) {
              entry.target.classList.add(styles.slideInRight);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (infoWrapperRef.current) {
      observer.observe(infoWrapperRef.current);
    }
    if (logoRef.current) {
      observer.observe(logoRef.current);
    }

    return () => {
      if (infoWrapperRef.current) observer.unobserve(infoWrapperRef.current);
      if (logoRef.current) observer.unobserve(logoRef.current);
    };
  }, []);

  return (
    <div className={styles.hero_layout}>
      <div ref={infoWrapperRef} className={`${styles.info_wrapper} ${styles.hidden}`}>
        <h1 className={styles.h1}>
          Открыт набор<br /> на <span className={styles.gradient}>цифровую</span> <br /> кафедру МВА
        </h1>
        <h3 className={styles.h3}>приём заявок на обучение в 2025-2026</h3>
        <p className={styles.info}>
          Возможность получения студентами дополнительных цифровых компетенций на бесплатной основе.*
        </p>
        <ButtonCall />
      </div>
      <img 
        ref={logoRef} 
        className={`${styles.mva_logo} ${styles.hidden}`} 
        src={mvaLogo} 
        alt="Логотип МВА" 
      />
    </div>
  );
};

export default Hero;