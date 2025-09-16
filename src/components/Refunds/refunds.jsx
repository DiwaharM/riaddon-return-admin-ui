import React, { useEffect, useState } from "react";
import {createRefund, getSingleRefund } from "./functionality";
import SuccessPopup from "../../savepopup.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
export const RefundComponent = () => {


    const data = {

        originalPaymentMethod: false,
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false


    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
        getSingleRefund(setState)

    }, []);


    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };


    const handleChangeCodOptions = (e) => {
        const { name, checked } = e.target;
        setState(prevState => ({
            ...prevState,
            [name]: checked
        }));
    };







    const handleSaveChange = async () => {

        if (state?.originalPaymentMethod === false) {


            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;

        }

        const input = {

            originalPaymentMethod: state?.originalPaymentMethod || false,

        }
        console.log("createRefund", input)
        createRefund(input, setState)

        setState((prev) => ({
            ...prev,
            showSuccessPopup: true
        }));

    };




    return (
        <div className="ri-retrun-portal-page">
            <h2 className="header-subtitle-all">Refunds</h2>

            <div className="ri-portal-save-button" >
                <button onClick={handleSaveChange} className="portal-save">Save</button>
            </div>
            {state?.showSuccessPopup && (
                <SuccessPopup onClose={handleClosePopup} />
            )}
            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please select the options</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}
            <div className="ri-exchange-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h1>Refunds</h1>
                </div>
                <div className="ri-portal-content" >
                    <p>Settings on mode of refunds</p>
                </div>
            </div>
            <div className="ri-apps-portal-margin">
                <div className="ri-app-items-width100">
                    <div className="cod-description">Return refunds options</div>
                    <div className="exchange-flex">

                        <label className='exchange-label-table'>

                            <input className='exchange-chekbox-table'
                                type='checkbox'
                                checked={state?.originalPaymentMethod}
                                name='originalPaymentMethod'
                                onChange={handleChangeCodOptions}

                            />
                            <div className="exchange-collection-text">Original payment method</div>

                        </label>

                    </div>
                </div>


            </div>




            {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default RefundComponent;
