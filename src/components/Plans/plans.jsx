import { useEffect, useState } from "react";
import { appSubscriptionCreate, getAllEnabledSubscription, getAppSubscriptionCreate } from "./functionality";
import './plans.css';
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";


const PlansComponent = () => {


    const navigate = useNavigate();

    const [state, setState] = useState({
        data: [],
        isLoading: false
    });
    console.log("state", state)

    const currentPlan = state?.data?.some(plan => plan.activePlan === true);

 
    useEffect(() => {
        getAllEnabledSubscription(setState);



    }, []);





    const handleSaveChange = async (data) => {
        const id = data._id;
        const input = {
            name: data?.title,
            returnUrl: "http://localhost:8000/payment",
            lineItems: [
                {
                    plan: {
                        appRecurringPricingDetails: {
                            price: {
                                amount: data?.price,
                                currencyCode: "INR"
                            },
                            interval: "EVERY_30_DAYS"
                        }
                    }
                }
            ],
            test: true,
            trialDays: data.trialDays
        };

        console.log(input, "input");
        appSubscriptionCreate(input, id, navigate);
    };







    return (
        <div className="select-plan-page-admin">

            <div className="plans-page">
             
                {!currentPlan &&
                    <h3>Currently, no Plan is Active.</h3>

                }
                <div className="plans-container">
                    {state?.data?.map((plan) => (
                        <div key={plan._id} className="plan">

                            {plan?.price !== 0 && plan?.trialDays && (
                                <div className="trial-badge">{plan?.trialDays}-DAY TRIAL</div>
                            )}



                            <div className="plan-header">
                                <img
                                    src={require('../../assets/images/plan.jpg')}
                                    alt={`${plan?.title} Icon`}
                                />
                            </div>
                            <h2 className="plan-title">{plan?.title}</h2>

                            <p disabled={plan?.activePlan} onClick={() => handleSaveChange(plan)} className={`plan-price ${plan?.activePlan ? 'disabled' : ''}`}>
                                <p>
                                    {plan?.price === 0
                                        ? plan?.priceLable
                                        : `${plan?.priceLable}/Month`}
                                    {plan?.activePlan && " (Activated)"}
                                </p>

                            </p>

                            <ul className="plan-features">
                                {plan?.features.map((feature, index) => (
                                    <li key={index} className={index % 2 === 0 ? "ri-paln-li-backround" : ""}>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            {/* <button >Select</button> */}
                        </div>
                    ))}
                </div>
            </div>
            {state?.isLoading && <LoadingIcon/>}

        </div>
    );


}
export default PlansComponent;
