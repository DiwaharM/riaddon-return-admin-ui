import React from "react";
import style from "./noDataFound.module.scss";

function NoDataFoundV1() {
    return (
        <div className={style.noDataContainer}>
            <img className={style.noDataImage} src={require('../../../assets/images/nodata.png')} alt="Logo" />
            <h2 className={style.noDataMsg}>No matching products available</h2>
        </div>
    )
}

export default NoDataFoundV1