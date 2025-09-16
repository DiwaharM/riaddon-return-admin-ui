import React, { useEffect, useState } from "react";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import style from "./payment.module.scss"
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

import { getAllPaymentProvider } from "./functionality.js";
import PaymentProviderCard from "./paymentProviderCard.jsx";

export const ViewAllPaymentProvider = () => {


    const data = {

        isLoading: false,
        paymentProviderData:[]

    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getRecurringPlanDetails(setState,navigate)
        getAllPaymentProvider(setState)

    }, []);
  

    return (
        <div className={style.integrationPage}>
            <h2 className="header-subtitle-all">Payment Provider</h2>
         
            {/* <div className={style.integrationBoxshadow}>
                <div className={style.title}>
                    <h1>Payment Provider</h1>
                </div>
                <div>
                    <p>Need different payment provider
                    </p>
                </div>
            </div> */}

            <div className={style.integrationGrid}>
                    {state?.paymentProviderData && state?.paymentProviderData?.map((payment, index) => (
                        <PaymentProviderCard
                            key={index}
                            title={payment?.title}
                            provider={payment?.provider}
                            status={payment?.status}
                            id={payment?._id}
                            getAllPayment={() => getAllPaymentProvider(setState)}
                        />
                    ))}
                </div>
           

                {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default ViewAllPaymentProvider;
