import React, { useEffect, useState } from "react";
import SuccessPopup from "../../savepopup.jsx";
import { useNavigate, useParams } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { getSingleWebHook, updateWebHook } from "./functionality.js";
import style from "./webHook.module.scss";
import './webhook.css'
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";

export const UpdateWebHook = () => {
    const { id } = useParams();

    const navigate = useNavigate();
    const initialState = {
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false,
        name: '',
        payloadUrl: '',
        headerKey: '',
        headerValue: '',
        events: [], // To hold selected events,
        dropdownOpen: false
    };

    const [state, setState] = useState(initialState);

    console.log("events", state)

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate);
        getSingleWebHook(id, setState)
    }, []);

    const eventFields = [
        { title: "Request Submitted", value: "return-request",description:"Occurs whenever a return  request is submitted" },
        { title: "Shipment Label Created", value: "label-generate",description:"Occurs whenever the reverse shipment request is updated" },
        { title: "Refund Issue", value: "shipment-return-request",description:"Occurs whenever a refund is initiated" },
        { title: "Exchange Created", value: "exchange-request",description:"Occurs whenever a exchange request is submitted" },
        { title: "Request Rejected", value: "request-reject",description:"Occurs whenever a return/exchange order is rejected" },
        { title: "Item Received", value: "return-item-markAs-received",description:"Occurs whenever a return item is received" },
    ];

    const handleFieldChange = (fieldName, value) => {
        setState(prevState => ({
            ...prevState,
            [fieldName]: value,
        }));
    };

    const handleBack = () => {
        navigate('/developer-tools');
    };

    const handleSaveChange = async () => {
        if (!state?.name.trim() || !state?.payloadUrl.trim() || state?.events?.length === 0){
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }



        let updatedEvents;

        if (Array.isArray(state?.events)) {
            updatedEvents = state?.events?.join(',')

        } else {
            updatedEvents = [];
        }
        let splitEvents = updatedEvents?.split(',');


        const input = {
            name: state?.name,
            events: state?.events,
            payloadUrl: state?.payloadUrl,
            headerKey: state?.headerKey,
            headerValue: state?.headerValue,
            events: splitEvents
        };


        console.log("input", input)

        updateWebHook(id, input, setState);

    };

    const handleClosePopup = () => {
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: false,
        }));
    };

    const toggleDropdown = () => {
        setState(prevState => ({
            ...prevState,
            dropdownOpen: !prevState.dropdownOpen,
        }));
    };

    const handleEventSelection = (value) => {
        setState((prevState) => {
            const isSelected = prevState.events.includes(value);

            const updatedEvents = isSelected
                ? prevState.events.filter((event) => event !== value) // Remove if already selected
                : [...prevState.events, value]; // Add if not selected

            return {
                ...prevState,
                events: updatedEvents,
            };
        });
    };







    return (
        <div className={style.automationMainPage}>
            {state.showSuccessPopup && <ConfirmPopupPackage
                onClose={handleClosePopup}
                navigateLink={'developer-tools'}
            />}
            {state.validationPopup && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <div className="popup-message">Please fill all fields *.</div>
                        <button
                            className="close-popup-button"
                            onClick={() => setState(prevState => ({ ...prevState, validationPopup: false }))}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            <div className={style.saveButtonsFlex}>
                <button onClick={handleBack} className={style.backButton}>Back</button>
                <button onClick={handleSaveChange} className={style.saveButton}>Update</button>
            </div>

            <div className={style.boxShadow}>
                <div className={style.formGroups}>
                    <label>Webhook Name *</label>
                    <input
                        type="text"
                        name="name"
                        value={state.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Enter name"
                    />
                </div>

                <div className={style.formGroups}>
                    <label>PayLoad Url *</label>
                    <input
                        type="text"
                        name="payloadUrl"
                        value={state.payloadUrl}
                        onChange={(e) => handleFieldChange('payloadUrl', e.target.value)}
                        placeholder="Enter payloadUrl"
                    />
                </div>




                <div className={style.formGroups}>
                    <label>Header Key (optional)</label>
                    <input
                        type="text"
                        name="headerKey"
                        value={state.headerKey}
                        onChange={(e) => handleFieldChange('headerKey', e.target.value)}
                        placeholder="Enter headerKey"
                    />
                </div>

                <div className={style.formGroups}>
                    <label>Header Value (Optional)</label>
                    <input
                        type="text"
                        name="headerValue"
                        value={state.headerValue}
                        onChange={(e) => handleFieldChange('headerValue', e.target.value)}
                        placeholder="Enter headerValue"
                    />
                </div>


                <div className={style.formGroups}>
                    <label>Select Events *</label>
                    <div className={style.dropdown}>
                        <div
                            onClick={toggleDropdown}
                            className={style.dropdownHeader}
                        >
                            <span>Select Events</span>
                            <span className={`${style.icon} ${state?.dropdownOpen ? style.open : ''}`}>
                                ▼
                            </span>
                        </div>
                        {state?.dropdownOpen && (
                            <div className={style.dropdownList}>
                                {eventFields.map(event => (
                                    <div key={event.value} className={style.dropdownItem}>
                                        <input
                                            type="checkbox"
                                            checked={state?.events.includes(event.value)} // Corrected logic
                                            onChange={() => handleEventSelection(event.value)}
                                        />
                                        <div className={style.flexDescription}>
                                            <h4>{event.title}</h4>
                                            <span>{event.description}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>



            </div>

            {state.isLoading && <LoadingIcon />}
        </div>
    );
};

export default UpdateWebHook;
