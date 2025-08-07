import type { FC } from "react";
import styles from "./For.module.css";
import { Grid } from "@mui/material";

const For: FC = () => {
  return (
    <div id="for" className={styles.wrapper}>
      <h2 className={styles.h2}>
        Для кого программа?<span className={styles.h2_span}>*</span>
      </h2>
      <p className={styles.p}>
        * — Студент имеет право на обучение на цифровой кафедре МВА
        на бесплатной основе. <br />
        Цифровая кафедра МВА доступна для студентов, обучающихся по
        специальностям и направлениям подготовки, не относящимся к ИТ-сфере.
      </p>
      <Grid 
        container 
        spacing={3} // Универсальный отступ между элементами
        justifyContent={"center"}
      >
        {/* На мобилке (xs) - 12 колонок (полная ширина), на планшете (sm) - 6 колонок (2 в ряд), на десктопе (md) - 4 колонки (3 в ряд) */}
        {/* @ts-ignore */}
        <Grid item xs={12} sm={6} md={4}>
          <div className={styles.item_wrapper}>
            <h2 className={styles.head}>2-4</h2>
            <p className={styles.txt}>
              курсы <br />
              бакалавриата
            </p>
          </div>
        </Grid>
        {/* @ts-ignore */}
        <Grid item xs={12} sm={6} md={4}>
          <div className={styles.item_wrapper}>
            <h2 className={styles.head}>3-5</h2>
            <p className={styles.txt}>
              курсы
              <br /> специалитета
            </p>
          </div>
        </Grid>
        {/* @ts-ignore */}
        <Grid item xs={12} sm={6} md={4}>
          <div className={styles.item_wrapper}>
            <h2 className={styles.head}>1-2</h2>
            <p className={styles.txt}>
              курс<br />
              магистратуры
            </p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default For;