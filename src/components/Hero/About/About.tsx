import type { JSX } from "@emotion/react/jsx-runtime";
import { Grid } from "@mui/material";
import type { FC } from "react";
import styles from "./About.module.css";

const About: FC = (): JSX.Element => {
  return (
    <Grid 
      container 
      spacing={2} // Универсальный отступ между элементами
      justifyContent={"center"}
    >
      {/* На мобилке (xs) - 12 колонок (полная ширина), на десктопе (md) - 3 колонки (4 в ряд) */}
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <h2 className={styles.h2}>2000+</h2>
          <p className={styles.txt}>
            обучающихся
            <br /> ежегодно
          </p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <h2 className={styles.h2}>9 мес.</h2>
          <p className={styles.txt}>
            длительность <br />
            программы
          </p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <h2 className={styles.h2}>10+</h2>
          <p className={styles.txt}>
            индустриальных
            <br /> партнёров
          </p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <h2 className={styles.h2}>100+</h2>
          <p className={styles.txt}>
            практических <br />
            кейсов
          </p>
        </div>
      </Grid>
    </Grid>
  );
};

export default About;