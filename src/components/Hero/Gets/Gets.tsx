import type { JSX } from "@emotion/react/jsx-runtime";
import type { FC } from "react";
import styles from "./Gets.module.css";
import SchoolIcon from "@mui/icons-material/School";
import ChecklistIcon from "@mui/icons-material/Checklist";
import GitHub from "@mui/icons-material/GitHub";
import CodeIcon from "@mui/icons-material/Code";
import { Grid } from "@mui/material";

const Gets: FC = (): JSX.Element => {
  return (
    <Grid 
      id="about" 
      container 
      spacing={2} // Отступы между элементами
      justifyContent="center" // Центрирование (опционально)
    >
      {/* Каждый элемент занимает 12 колонок на мобилке (полная ширина) и 3 на десктопе (4 в ряд) */}
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <SchoolIcon sx={{ fontSize: 60, color: "#007aff" }} />
          <p>Диплом о профессиональной переподготовке, дающий право работы по IT-специальности</p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <ChecklistIcon sx={{ fontSize: 60, color: "#007aff" }} />
          <p>Дополнительные баллы при поступлении в магистратуру по итогам конкурса итоговых аттестационных работ</p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <GitHub sx={{ fontSize: 60, color: "#007aff" }} />
          <p>Реализованный проект по заказу IT или отраслевой компании в портфолио</p>
        </div>
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} md={3}>
        <div className={styles.item_wrapper}>
          <CodeIcon sx={{ fontSize: 60, color: "#007aff" }} />
          <p>Практическая подготовка на базе компании-партнера</p>
        </div>
      </Grid>
    </Grid>
  );
};

export default Gets;