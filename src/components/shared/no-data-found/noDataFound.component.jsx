import React from "react";
import style from "./noDataFound.module.scss";

function NoDataFound() {
    return (
        <div className={style.noDataContainer}>
            <img className={style.noDataImage} src={require('../../../assets/images/nodata.png')} alt="Logo" />
            <h2 className={style.noDataMsg}>No Data Found</h2>
        </div>
    )
}

export default NoDataFound