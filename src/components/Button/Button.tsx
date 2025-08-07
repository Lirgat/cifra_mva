import type { JSX } from "@emotion/react/jsx-runtime";
import { Button } from "@mui/material";
import { type FC } from "react";
import styles from "./Button.module.css"


const ButtonCall:FC = ():JSX.Element => {
    return(
        <Button sx={{width: 300}} variant='contained'><a className={styles.button_link} href="https://forms.yandex.ru/cloud/686e2ad3068ff00d712062f1">Подать заявку</a></Button>
    )
}

export default ButtonCall