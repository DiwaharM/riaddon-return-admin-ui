import React, { useEffect, useState } from "react";
import SuccessPopup from "../../savepopup.jsx";
import { useNavigate, useParams } from "react-router-dom";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import './packages.css'
import { getPackages, updatePackages } from "./functionality.js";
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";

export const UpdatePackages = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const initialState = {
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false,
        name: '',
        length: '',
        width: '',
        height: '',
        dimensionsUnit: '',
        weight: '',
        weightUnit: '',
        error: false,
        message: ""
    };

    const [state, setState] = useState(initialState);
    console.log("state", state)

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate);
        getPackages(id, setState)
    }, []);

    const handleFieldChange = (fieldName, value) => {
        setState(prevState => ({
            ...prevState, error: false,
            [fieldName]: value,
        }));
    };

    const handleClosePopup = () => {
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: false,
        }));
    };

    const handleBack = () => {
        navigate('/packages');
    };

    const handleSaveChange = async () => {
        const requiredFields = [
            'name',
            'length',
            'width',
            'height',
            'dimensionsUnit',
            'weight',
            'weightUnit',
        ];

        const isAnyFieldEmpty = requiredFields.some(field => state[field] === "");

        if (isAnyFieldEmpty) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }
        if (state?.error) {
            setState(prevState => ({
                ...prevState,
                message: state.message,
            }));
        } else {
            setState(prevState => ({
                ...prevState,
                message: '',
                error: false
            }));

        }


        const input = {
            name: state?.name || '',
            length: state?.length.toString() || '',
            width: state?.width.toString() || '',
            height: state?.height.toString() || '',
            dimensionsUnit: state?.dimensionsUnit || '',
            weight: state?.weight.toString() || '',
            weightUnit: state?.weightUnit || '',
        };
        if (!isAnyFieldEmpty && !state.error) {
            updatePackages(id, input, setState);
        }

    };

    return (
        <div className="ri-retrun-portal-page">


            <div className="ri-portal-save-button-reason" >
                <button onClick={handleBack} className="portal-back">Back</button>
                <button onClick={handleSaveChange} className="portal-save">Update Package</button>
            </div>
            {state.showSuccessPopup && <ConfirmPopupPackage
                onClose={handleClosePopup}
                navigateLink={'packages'}
            />}

            {/* {state.showSuccessPopup && <SuccessPopup onClose={handleClosePopup} />} */}
            {state.validationPopup && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <div className="popup-message">Please fill in all fields.</div>
                        <button
                            className="close-popup-button"
                            onClick={() => setState(prevState => ({ ...prevState, validationPopup: false }))}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            <div className="ri-exchange-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h1>Packages</h1>
                </div>
                <div className="ri-portal-content" >
                    <p>Update Package Template</p>
                </div>
            </div>

            <div className="package-template-page">
                <div className="package-template-form">
                    <div className="form-group">
                        <label>Package Name</label>
                        <input
                            type="text"
                            name="name"
                            value={state.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            placeholder="Enter name"
                            maxLength={50}
                        />
                    </div>
                    {state?.error && <div className="ri-package-name-exit">{state?.message}</div>}

                    <div>Dimensions</div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Length</label>
                            <input
                                type="text"
                                value={state.length}
                                // onChange={(e) => handleFieldChange('length', e.target.value)}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (/^\d*$/.test(value)) {  // Allow only numeric values
                                        handleFieldChange('length', value === "" ? "" : Math.max(1, Number(value)));
                                    }
                                }}
                                placeholder="e.g. 5"
                            />
                        </div>
                        <div className="form-group">
                            <label>Width</label>
                            <input
                                type="text"
                                value={state.width}
                                // onChange={(e) => handleFieldChange('width', e.target.value)}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (/^\d*$/.test(value)) {  // Allow only numeric values
                                        handleFieldChange('width', value === "" ? "" : Math.max(1, Number(value)));
                                    }
                                }}
                                placeholder="e.g. 6"
                            />
                        </div>
                        <div className="form-group">
                            <label>Height</label>
                            <input
                                type="text"
                                value={state.height}
                                // onChange={(e) => handleFieldChange('height', e.target.value)}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (/^\d*$/.test(value)) {  // Allow only numeric values
                                        handleFieldChange('height', value === "" ? "" : Math.max(1, Number(value)));
                                    }
                                }}
                                placeholder="e.g. 7"
                            />
                        </div>
                        <div className="form-group">
                            <label>Unit</label>
                            <select
                                value={state.dimensionsUnit}
                                onChange={(e) => handleFieldChange('dimensionsUnit', e.target.value)}
                            >
                                <option disabled value="">Select</option>
                                <option value="in">in</option>
                                <option value="cm">cm</option>
                            </select>
                        </div>
                    </div>
                    <div>Weight</div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Weight</label>
                            <input
                                type="text"
                                value={state.weight}
                                // onChange={(e) => handleFieldChange('weight', e.target.value)}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (/^\d*$/.test(value)) {  // Allow only numeric values
                                        handleFieldChange('weight', value === "" ? "" : Math.max(1, Number(value)));
                                    }
                                }}
                                placeholder="e.g. 10"
                            />
                        </div>
                        <div className="form-group">
                            <label>Unit</label>
                            <select
                                value={state.weightUnit}
                                onChange={(e) => handleFieldChange('weightUnit', e.target.value)}
                            >
                                <option disabled value="">Select</option>
                                <option value="g">g</option>
                                <option value="kg">kg</option>
                                <option value="oz">oz</option>
                                <option value="lb">lb</option>

                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {state.isLoading && <LoadingIcon />}
        </div>
    );
};

export default UpdatePackages;
