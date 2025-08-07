import type { JSX } from "@emotion/react/jsx-runtime";
import type { FC } from "react";
import styles from "./Line.module.css"

const Line:FC = ():JSX.Element => {
    return(
        <div className={styles.line_wrapper}>
            <div className={styles.line}></div>
        </div>
    )
}

export default Line