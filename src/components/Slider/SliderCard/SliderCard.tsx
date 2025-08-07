 import type { JSX } from "@emotion/react/jsx-runtime";
import type { FC } from "react";
import styles from "./SliderCard.module.css";
import type { ProgramsItem } from "../../../types/type";
import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedUserTwoToneIcon from "@mui/icons-material/VerifiedUserTwoTone";

const SliderCard: FC<ProgramsItem> = ({
  cardImg,
  cardName,
  cardGets,
  moreInfo,
  qualify,
}): JSX.Element => {
  return (
    <Card className={styles.card}
      sx={{
        maxWidth: 400,
        borderRadius: 5,
        boxShadow: "0px 0px 5px 0px rgb(108, 108, 108);",
      }}
    >
      <CardMedia component="img" height={220} image={cardImg} alt={cardName} />
      <CardContent>
        <Typography sx={{ fontSize: 24, fontWeight: 700, color: "#33333" }}>
          {cardName}
        </Typography>
        {cardGets.map((el, index) => (
          <Typography
            sx={{
              marginTop: "15px",
              display: "flex",
              alignItems: "start",
              gap: "5px",
              color: "#7b7b7b",
              fontWeight: "600",
            }}
            key={index}
          >
            <CheckCircleOutlineIcon
              sx={{ color: "rgb(129, 200, 22)", fontSize: 30 }}
            />{" "}
            {el}
          </Typography>
        ))}
        <Button
          href={moreInfo}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            color: "#ffffff",
            backgroundColor: "#007aff",
            fontWeight: 700,
            marginTop: "20px",
            fontSize: "16px",
            width: "100%",
          }}
        >
          Подробнее
        </Button>
      </CardContent>
      <CardContent>
        <Typography
          sx={{
            color: "#33333",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <VerifiedUserTwoToneIcon
            sx={{ color: "#007aff", fontSize: "34px" }}
          />{" "}
          <Typography sx={{ color: "#333333", fontWeight: 300 }}>
            <span className={styles.qualify_span}>Квалификация</span>
            <br />
            {qualify}
          </Typography>
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SliderCard;
