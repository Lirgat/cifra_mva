import type { JSX } from "@emotion/react/jsx-runtime";
import type { FC } from "react";
import styles from "./Slider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import programs from "../../store/store";
import SliderCard from "./SliderCard/SliderCard";

const Slider: FC = (): JSX.Element => {
  return (
    <div id="programs" className={styles.wrapper}>
      <h2 className={styles.h2}>Образовательные программы</h2>

      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1} // показываем 1 слайд
        centeredSlides={true} // центрируем слайд
        pagination={{ clickable: true }}
        navigation
        className={styles.swiperContainer}
      >
        {programs.map((el, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <SliderCard
              cardName={el.cardName}
              cardImg={el.cardImg}
              cardGets={el.cardGets}
              moreInfo={el.moreInfo}
              qualify={el.qualify}
              forWho={el.forWho}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
