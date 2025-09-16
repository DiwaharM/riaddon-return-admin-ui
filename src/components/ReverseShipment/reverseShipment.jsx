import React, { useEffect, useState } from "react";
import { createReverseShipment, getSingleReverseShipment } from "./functionality";
import SuccessPopup from "../../savepopup.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

import './reverseShipment.css'

export const ReverseShipment = () => {

    const navigate = useNavigate();

    const data = {
        enableFatFees: true,
        enableReturnFees: false,
        enableExchangeFees: false,
        returnCharge: '',
        exchangeCharge: '',
        returnType: 'request',
        exchangeType: 'request',
        enableFirstTimeFree: false,
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false
    };

    const [state, setState] = useState(data);

    console.log("ReverseShipment", state)


    useEffect(() => {
        getRecurringPlanDetails(setState, navigate);
        getSingleReverseShipment(setState);
    }, []);

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setState((prevState) => ({
            ...prevState,
            [name]: type === "checkbox" ? checked : value,
        }));
    };


    const handleSaveChange = async () => {


        if (!state?.enableReturnFees && !state?.enableExchangeFees) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }

        if (state?.enableReturnFees) {
            if (!state?.returnCharge || !state?.returnType) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                }));
                return;
            }
        }
        if (state?.enableExchangeFees) {
            if (!state?.exchangeCharge || !state?.exchangeType) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                }));
                return;
            }
        }
        const input = {
            enableFatFees: state?.enableFatFees || false,
            enableReturnFees: state?.enableReturnFees || false,
            enableExchangeFees: state?.enableExchangeFees || false,
            returnCharge: state?.returnCharge || '',
            exchangeCharge: state?.exchangeCharge || '',
            returnType: state?.returnType || '',
            exchangeType: state?.exchangeType || '',
            enableFirstTimeFree: state?.enableFirstTimeFree || false,
        };
        createReverseShipment(input, setState);
        setState((prev) => ({
            ...prev,
            showSuccessPopup: true
        }));
    };

    return (
        <div className="ri-retrun-portal-page">
            <h2 className="header-subtitle-all">Reverse Shipment</h2>

            <div className="ri-portal-save-button" >
                <button onClick={handleSaveChange} className="portal-save">Save</button>
            </div>
            {state?.showSuccessPopup && <SuccessPopup onClose={handleClosePopup} />}


            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please Fill the values</div>
                        <button
                            className="error-close-btn"
                            onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
            <div className="ri-exchange-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h3>Reverse Shipment/Pickup</h3>
                </div>
                <div className="ri-portal-content" >
                    <p>Configuration on when Reverse Shipment Fee is charged</p>
                </div>
            </div>

            <div className="ri-apps-portal-margin">
                <div className="ri-app-items-width100">
                    <div className="ri-ex-options-title">Reverse shipment payment (Contact Us)</div>

                    <div>

                        <div className="flat-fee-text">
                            <input
                                className="exchange-type-input"
                                type="radio"
                                name="enableFatFees"
                                value="enableFatFees"
                                checked={state?.enableFatFees}
                                onChange={handleChange}

                            />
                            <div>Deduct Flat Fee</div>
                        </div>

                        <div className="reverse-shipment-return">

                            <div className="reverse-shipment-enableReturnFees">
                                <input
                                    className="exchange-chekbox-table"
                                    type="checkbox"
                                    name="enableReturnFees"
                                    checked={state?.enableReturnFees}
                                    onChange={handleChange}
                                />

                            </div>
                            <div className="text-enableReturnFees"> Charge reverse shipment fee for returns</div>

                            <div className="returnCharge-flex">
                                <input
                                    type="text"
                                    name="returnCharge"
                                    value={state?.returnCharge}
                                    onChange={handleChange}
                                    placeholder="price"
                                />
                                <div className="text-enableReturnFees">once per each</div>

                                <select
                                    name="returnType"
                                    value={state.returnType}
                                    onChange={handleChange}
                                >
                                    <option value="request">Request</option>
                                    <option value="order">Order</option>
                                </select>
                            </div>

                        </div>




                        <div className="reverse-shipment-return">

                            <div className="reverse-shipment-enableReturnFees">
                                <input
                                    className="exchange-chekbox-table"
                                    type="checkbox"
                                    name="enableExchangeFees"
                                    checked={state?.enableExchangeFees}
                                    onChange={handleChange}

                                />

                            </div>
                            <div className="text-enableReturnFees">Charge reverse shipment fee for exchange</div>

                            <div className="returnCharge-flex">
                                <input
                                    type="text"
                                    name="exchangeCharge"
                                    value={state?.exchangeCharge}
                                    onChange={handleChange}

                                    placeholder="price"
                                />
                                <div className="text-enableReturnFees">once per each</div>

                                <select
                                    name="exchangeType"
                                    value={state.exchangeType}
                                    onChange={handleChange}

                                >
                                    <option value="request">Request</option>
                                    <option value="order">Order</option>
                                </select>
                            </div>

                        </div>


                        <div className="one-time-charge" >
                            <input
                                className="exchange-chekbox-table"
                                type="checkbox"
                                name="enableFirstTimeFree"
                                checked={state?.enableFirstTimeFree}
                                onChange={handleChange}

                            />
                            <div className="exchange-collection-text">
                                Do not charge for the first exchange request for an order
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {state?.isLoading && <LoadingIcon />}
        </div>
    );
};

export default ReverseShipment;
