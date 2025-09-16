import React, { useEffect, useState } from "react";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import style from "./shipment.module.scss"
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import ShimentCard from "./shipmentCard.jsx";
import { getAllShipmentProvider } from "./functionality.js";

export const ShipmentProviderComponent = () => {


    const data = {

        isLoading: false,
        shipmentData:[]

    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getRecurringPlanDetails(setState,navigate)
        getAllShipmentProvider(setState)

    }, []);
  

    return (
        <div className={style.integrationPage}>
            <h2 className="header-subtitle-all">Shipment Provider</h2>
         
            {/* <div className={style.integrationBoxshadow}>
                <div className={style.title}>
                    <h1>Shipment Provider</h1>
                </div>
                <div>
                    <p>Need different shipment provider
                    </p>
                </div>
            </div> */}

            <div className={style.integrationGrid}>
                    {state?.shipmentData && state?.shipmentData?.map((shipment, index) => (
                        <ShimentCard
                            key={index}
                            logo={shipment?.logo}
                            title={shipment?.title}
                            name={shipment?.name}
                            status={shipment?.status}
                            id={shipment?._id}
                            getAllShipment={() => getAllShipmentProvider(setState)}
                        />
                    ))}
                </div>
           

                {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default ShipmentProviderComponent;
