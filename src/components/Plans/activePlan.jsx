
import { useEffect, useRef, useState } from "react";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { getRecurringPlanDetails } from "./functionality.js";




export default function ActivePlanComponent() {


    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

   console.log(data,"data")

    useEffect(() => {
        getRecurringPlanDetails(setData);

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);

    }, []);

   






   

    
    if (isLoading) {
        return <LoadingIcon type={2} />;
    }

   
    return (
        <div className="view-all-page">
            <div className="admin-page-background">
                <h2 className="head-test-view-all">Active Plan List</h2>
                <div className="boxShadow">
                    <table>
                            <thead className="thead">
                                <tr className="border ">
                                    <th className="id border-background" >TITLE</th>
                                    <th className="name border-background">PRICE</th>
                                    <th className="name border-background">TRAIL DAYS</th>
                                    <th className="actions border-background">TRAIL END DATE</th>
                                    <th className="actions border-background">BILLING DATE</th>
                                    <th className="actions border-background">STATUS</th>
                                    <th className="actions border-background">CURRENCY</th>


                                </tr>
                            </thead>
                            <tbody>
                                <tr key={data.chargeId} className="border-active-plan">
                                    <td className="id ">{data.name}</td>
                                    <td className="name ">{data.price}</td>
                                    <td className="name ">{data.trialDays}</td>
                                    <td className="actions ">{data.trialEndOn}</td>
                                    <td className="actions ">{data.billingOn}</td>
                                    <td className="actions ">{data.status}</td>
                                    <td className="name">{data.currency}</td>

                                </tr>
                        </tbody>
                    </table>


                   





                </div>
            </div>
        </div>
    );
}






