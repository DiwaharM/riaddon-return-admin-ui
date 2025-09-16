import React, { useEffect, useState } from "react";
import { createCOD, getSingleCOD } from "./functionality";
import SuccessPopup from "../../savepopup.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import './cod.css'
export const CodConfiguration = () => {


    const data = {

        isUpi: false,
        isBank: false,
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false


    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
        getSingleCOD(setState)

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

        if (state?.isBank === false && state?.isUpi === false) {


            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;

        }

        const input = {

            isBank: state?.isBank || false,
            isUpi: state?.isUpi || false,

        }
        console.log("createCOD", input)

        createCOD(input, setState)
        setState((prev) => ({
            ...prev,
            showSuccessPopup: true
        }));

    };




    return (
        <div className="ri-retrun-portal-page">
            <h2 className="header-subtitle-all">COD Configuration</h2>

            <div className="ri-portal-save-button" >
                <button onClick={handleSaveChange} className="portal-save">Save</button>
            </div>
            {state?.showSuccessPopup && (
                <SuccessPopup onClose={handleClosePopup} />
            )}
            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please select anyone</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}
            <div className="ri-exchange-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h3>COD Configuration</h3>
                </div>
                <div className="ri-portal-content" >
                    <p>If you have special return policies for Cash on Delivery.</p>
                </div>
            </div>
            <div className="ri-apps-portal-margin">
                <div className="ri-app-items-width100">
                    <div className="cod-description">Issue refunds to bank account/UPI ID</div>
                    <div className="exchange-flex">

                        <label className='exchange-label-table'>

                            <input className='exchange-chekbox-table'
                                type='checkbox'
                                checked={state?.isBank}
                                name='isBank'
                                onChange={handleChangeCodOptions}

                            />
                            <div className="exchange-collection-text">Allow customer to enter bank account information</div>

                        </label>

                        <label className='exchange-label-table'>

                            <input className='exchange-chekbox-table'
                                type='checkbox'
                                name='isUpi'
                                checked={state?.isUpi}
                                onChange={handleChangeCodOptions}

                            />
                            <div className="exchange-collection-text">Allow customer to enter UPI ID information</div>

                        </label>

                        <div className="cod-content">Customer can choose whether to give bank account or UPI ID information if both options are selected</div>
                    </div>
                </div>


            </div>




            {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default CodConfiguration;
