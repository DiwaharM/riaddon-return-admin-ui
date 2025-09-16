import React, { useEffect, useState } from "react";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import style from "./integration.module.scss"
import { getAllIntegration} from "./functionality.js";
import IntegrationCard from "./integrationCard.component.jsx";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

export const IntegrationComponent = () => {


    const data = {

        connector: '',
        status: '',
        isLoading: false,
        integrationData:[]

    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getRecurringPlanDetails(setState,navigate)
        getAllIntegration(setState)

    }, []);
  

    return (
        <div className={style.integrationPage}>
            <h2 className="header-subtitle-all">Connector</h2>
         
            {/* <div className={style.integrationBoxshadow}>
                <div className={style.title}>
                    <h1>Integrations</h1>
                </div>
                <div>
                    <p>Need different integration?
                    Contact us</p>
                </div>
            </div> */}

            <div className={style.integrationGrid}>
                    {state?.integrationData.map((integration, index) => (
                        <IntegrationCard
                            key={index}
                            icon={integration?.icon}
                            title={integration?.title}
                            description={integration?.connector}
                            status={integration?.status}
                            getAllIntegration={() => getAllIntegration(setState)}
                        />
                    ))}
                </div>
           

                {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default IntegrationComponent;
