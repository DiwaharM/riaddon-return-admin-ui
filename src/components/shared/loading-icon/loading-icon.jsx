import React from "react";
import style from "./loading-icon.module.scss"

function LoadingIcon({type}) {

    return(
        <div className={type == 1 ? style.loadingDiv1 : style.loadingDiv2}>
            <div className={style.loadingBackground}>
                <div className={style.fixedSpinner}>
                    <div className={style.ldsEllipsis}>
                        <div className={style.primaryColor}></div>
                        <div className={style.secondaryColor}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoadingIcon