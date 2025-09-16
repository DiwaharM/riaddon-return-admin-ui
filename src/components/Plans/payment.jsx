import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getRecurringApplicationCharge } from "./functionality";
import style from "./payment.module.scss";



const PaymentComponent = () => {

    const { search } = useLocation();
    const navigate = useNavigate();
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const chargeId = params.charge_id
   console.log(params,"params")
   useEffect(() => {
     getRecurringApplicationCharge(chargeId, navigate)

   }, [])


    return (
      <div className="payment-loading-container">
      {params &&
                <div className={style.container}>
                    <div className={style.card}>
                        <div className={style.checkMark}>
                            <span className={style.checkMarkIcon}>&#10003;</span>
                        </div>
                        <h2 className={style.title}>Payment Successful! </h2>
                        <p className={style.description}>
                            The payment has been done successfully. Thank you.
                        </p>
                    </div>
                </div>
            }
    </div>
    );
    
}


export default PaymentComponent;
