import type { JSX } from "@emotion/react/jsx-runtime"
import type { FC } from "react"
import ButtonCall from "../Button/Button"
import styles from "./Footer.module.css"

const Footer:FC = ():JSX.Element => {
    return(
        <div className={styles.footer}>
            <ButtonCall />
            <p className={styles.txt}>*На обучение в 2025-2026 году*</p>
            <p className={styles.txt}>Электронная почта для справок</p>
            <a className={styles.mail} href="mailto:support@mgavm.ru">support@mgavm.ru</a>
        </div>
    )
}

export default Footer