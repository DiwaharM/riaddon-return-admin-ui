import React, { useEffect, useState } from "react";
import SuccessPopup from "../../savepopup.jsx";
import './returnreason.css';
import { createReturnReason } from "./functionality.js";
import { useNavigate } from "react-router-dom";
import { getRecurringPlanDetails, getRecurringPlanDetails1 } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";

export const ReturnReasonComponent = () => {

    const navigate = useNavigate();
    const data = {
        type: 'all',
        reasonTitle: '',
        reasonLabel: '',
        allowExchange: false,
        allowReturn: false,
        collectionPictures: 'no',
        condition: [],
        showSuccessPopup: false,
        collectionOptional: false,
        configuretag: false,
        customTags: '',
        customMatching: '',
        customTagLabel: '',
        isLoading: false,
        conditions: [{ customTags: '', customMatching: '', customTagLabel: '' }],
        validationPopup: false,



    }

    const [state, setState] = useState(data);

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
    }, []);

    function handleTitleChange(fieldName, value) {
        setState(prevState => ({
            ...prevState,
            [fieldName]: value
        }));
    }

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };

    const handleBack = () => {
        navigate('/returnreasons')
    };

    const returnReasonField = [
        { value: "SIZE_TOO_SMALL", title: "SIZE_TOO_SMALL" },
        { value: "SIZE_TOO_LARGE", title: "SIZE_TOO_LARGE" },
        { value: "UNWANTED", title: "UNWANTED" },
        { value: "NOT_AS_DESCRIBED", title: "NOT_AS_DESCRIBED" },
        { value: "WRONG_ITEM", title: "WRONG_ITEM" },
        { value: "DEFECTIVE", title: "DEFECTIVE" },
        { value: "STYLE", title: "STYLE" },
        { value: "COLOR", title: "COLOR" },
        { value: "OTHER", title: "OTHER" },
        { value: "UNKNOWN", title: "UNKNOWN" },
        { value: "Others", title: "Others" }

    ];
    const handleAddCondition = () => {
        setState((prevState) => ({
            ...prevState,
            conditions: [...prevState.conditions, { customTags: '', customMatching: '', customTagLabel: '' }],
        }));
    };


    const handleRemoveCondition = (index) => {
        setState((prev) => ({
            ...prev,
            conditions: prev.conditions.filter((_, idx) => idx !== index)
        }));
    };

    const handleConditionChange = (index, field, value) => {
        setState((prev) => {
            const updatedConditions = [...prev.conditions];
            if (!updatedConditions[index]) {
                updatedConditions[index] = { customTags: '', customMatching: '', customTagLabel: '' };
            }
            updatedConditions[index][field] = value;

            return {
                ...prev,
                conditions: updatedConditions,
            };
        });
    };

    const handleSaveChange = async () => {

        if (!state?.reasonTitle || !state?.reasonLabel) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;

        }

        if (state?.type === 'custom') {
            const hasValidCondition = state.conditions.some(condition =>
                condition.customTags === "" || condition.customMatching === "" || condition.customTagLabel === ""
            );

            if (hasValidCondition) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                }));
                return;
            }
        }



        let selectedConditions = [];

        if (state?.type === 'all') {
            selectedConditions.push({
                value: 'Matching all',
                title: 'all',
                type: state?.type || 'all',
            });
        } else if (state?.type === 'custom' && Array.isArray(state.conditions)) {
            selectedConditions = state.conditions.map((condition) => ({
                value: condition.customTagLabel || '',
                title: condition.customMatching || '',
                type: condition.customTags || '',
            }));
        }


        const input = {
            reasonTitle: state?.reasonTitle || '',
            reasonLabel: state?.reasonLabel || '',
            allowExchange: state?.allowExchange || false,
            allowReturn: state?.allowReturn || false,
            collectionPictures: state?.collectionPictures || '',
            collectionOptional: state?.collectionOptional || false,
            type: state?.type || '',
            condition: selectedConditions,
        };

        createReturnReason(input, setState);

        setState((prev) => ({
            ...prev,
            showSuccessPopup: true,
        }));
    };

    const handleToggleAllowExchange = () => {
        setState((prevState) => ({
            ...prevState,
            allowExchange: !prevState.allowExchange,
        }));
    };
    const handleToggleAllowReturn = () => {
        setState((prevState) => ({
            ...prevState,
            allowReturn: !prevState.allowReturn,
        }));
    };

    const confirmPopup = () => {
        setState((prev) => ({
            ...prev,
            configuretag: false
        }));

    }

    const handleTypeChange = (e) => {
        const { value } = e.target;
        setState((prev) => ({
            ...prev,
            type: value, configuretag: true
        }));
        if (value === 'custom') {
            setState((prev) => ({
                ...prev,
                configuretag: true
            }));
        } else {
            setState((prev) => ({
                ...prev,
                configuretag: false
            }));
        }
    };

    const handleConfigureTagsClick = () => {
        setState((prev) => ({
            ...prev,
            configuretag: true
        }));
    };

    const closePopup = () => {
        setState((prev) => ({
            ...prev,
            configuretag: false
        }));
    };

    const handlecollectionOptional = () => {
        setState((prevState) => ({
            ...prevState,
            collectionOptional: !prevState.collectionOptional,
        }));
    };
    return (
        <div className="ri-retrun-portal-page">
            <div className="ri-portal-save-button-reason" >
                <button onClick={handleBack} className="portal-back">Back</button>
                <button onClick={handleSaveChange} className="portal-save">Save Reason</button>
            </div>


            {state?.showSuccessPopup &&
                <ConfirmPopupPackage
                    onClose={handleClosePopup}
                    navigateLink={'returnreasons'}
                />}
            {state?.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please fill in all required fields * before saving.</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}

            <div className="ri-return-reason">
                <div className="text1-box-width50">
                    <div className="number-text-options">Return Reason </div>

                    <div className="ri-reason-title-max">
                        <div className="ri-name-of-reason">Name the reason *</div>
                        <div className="max-30">Max 30 chars</div>
                    </div>

                    <div className="reason-title-input">
                        <input
                            type="text"
                            name="reasonLabel"
                            value={state?.reasonLabel}
                            onChange={(e) => handleTitleChange('reasonLabel', e.target.value)}
                            placeholder="Enter title for the Name the reason"
                            maxLength={30}
                        />
                    </div>

                    <div className="reason-title-input">
                        <div className="ri-name-of-reason">Select Reason *</div>

                        <select id="reasonTitle"
                            value={state.reasonTitle}
                            onChange={(e) => handleTitleChange('reasonTitle', e.target.value)}>
                            <option value="">Select a reason</option>
                            {returnReasonField.map((reason) => (
                                <option key={reason.value} value={reason.value}>
                                    {reason.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="ri-reason-toggle-container">
                        <div>
                            <div className='allow-Return'>Allow Return *</div>

                            <div class="toggle-switch">
                                <input type="checkbox"
                                    id="toggle"
                                    class="toggle-input"
                                    className="toggle-input"
                                    checked={state?.allowReturn}
                                    onChange={handleToggleAllowReturn}
                                />
                                <label for="toggle" class="toggle-label">
                                    <span class="toggle-label-text no">No</span>
                                    <span class="toggle-label-text yes">Yes</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <div className='allow-Return'>Allow Exchange *</div>
                            <div class="toggle-switch ri-reason-Exchange">
                                <input type="checkbox"
                                    id="allowExchange"
                                    class="toggle-input"
                                    className="toggle-input"
                                    checked={state?.allowExchange}
                                    onChange={handleToggleAllowExchange}
                                />
                                <label for="allowExchange" class="toggle-label">
                                    <span class="toggle-label-text no">No</span>
                                    <span class="toggle-label-text yes">Yes</span>
                                </label>
                            </div>
                        </div>
                    </div>


                    <div className="ri-reason-collection-pictures">
                        <div className='ri-reason-collection-pictures-title'>Collection pictures </div>
                        <div className="collection-pictures-flex">
                            <label className='condition-type-label'>
                                <input
                                    className='condition-type-input'
                                    type="radio"
                                    name="collectionPictures"
                                    value="yes"
                                    checked={state?.collectionPictures === 'yes'}
                                    onChange={(e) => setState((prev) => ({ ...prev, collectionPictures: e.target.value }))}
                                />
                                <div className="ri-yes-option">Yes</div>
                            </label>

                            <label className='condition-type-label'>
                                <input
                                    className='condition-type-input'
                                    type="radio"
                                    name="collectionPictures"
                                    value="no"
                                    checked={state?.collectionPictures === 'no'}
                                    onChange={(e) => setState((prev) => ({ ...prev, collectionPictures: e.target.value }))}
                                />
                                <div className="ri-yes-option">No</div>
                            </label>
                        </div>
                    </div>

                    <div className="reason-checkbox-optional">
                        <label className='reason-label-table'>
                            <input className='reason-chekbox-table'
                                type='checkbox'
                                checked={state?.collectionOptional}
                                onChange={handlecollectionOptional}
                                disabled={state?.collectionPictures === 'no'}

                            />
                            <div className="optional-collection-text">Collection of pictures is optional</div>

                        </label>
                    </div>


                    <div className="ri-reason-collection-pictures">
                        <div className='ri-reason-collection-pictures-title'>Applicable products/customers</div>
                        <div className="type-pictures-flex">
                            <label className='condition-type-label type-radio-button'>
                                <input
                                    className='condition-type-input'
                                    type="radio"
                                    name="type"
                                    value="all"
                                    checked={state?.type === 'all'}
                                    onChange={(e) => handleTypeChange(e)}

                                />
                                <div className="ri-yes-option">All</div>
                            </label>

                            <label className='condition-type-label type-radio-button'>
                                <input
                                    className='condition-type-input'
                                    type="radio"
                                    name="type"
                                    value="custom"
                                    checked={state?.type === 'custom'}
                                    onChange={(e) => handleTypeChange(e)}
                                />
                                <div className="ri-any-option" onClick={handleConfigureTagsClick}>
                                    <div>Custom</div>
                                    <button className="text-configure-tag" onClick={handleConfigureTagsClick}>Configure tags</button>
                                </div>
                            </label>
                        </div>
                    </div>

                </div>
            </div>

            {state?.configuretag && state?.type === 'custom' && (
                <div className="popup-overlay-configure-popup">
                    <div className="popup-content-configure">
                        <h3>Configure Tags</h3>
                        {(state.conditions.length === 0 ? [{ customTags: '', customMatching: '', customTagLabel: '' }] : state.conditions).map((condition, index) => (
                            <div key={index} className="ri-configure-flex">
                                <select
                                    className="ri-customTags"
                                    name="customTags"
                                    value={condition.customTags}
                                    onChange={(e) =>
                                        handleConditionChange(index, 'customTags', e.target.value)
                                    }
                                >
                                    <option disabled value="">
                                        Select
                                    </option>
                                    <option value="productTag">productTag</option>
                                    <option value="customerTag">customerTag</option>
                                </select>

                                <select
                                    className="ri-customMatching"
                                    name="customMatching"
                                    value={condition.customMatching}
                                    onChange={(e) =>
                                        handleConditionChange(index, 'customMatching', e.target.value)
                                    }
                                >
                                    <option disabled value="">
                                        Select
                                    </option>
                                    <option value="equal">Equal</option>
                                    <option value="not-Equal">Not Equal</option>
                                </select>

                                <input
                                    className="ri-customTagLabel"
                                    type="text"
                                    name="customTagLabel"
                                    value={condition.customTagLabel}
                                    onChange={(e) =>
                                        handleConditionChange(index, 'customTagLabel', e.target.value)
                                    }
                                    placeholder="Type the tag here"
                                />

                                <button
                                    type="button"
                                    onClick={() => handleRemoveCondition(index)}
                                    className="remove-condition-btn"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                        <button type="button" onClick={handleAddCondition} className="add-condition-btn">
                            Add Condition
                        </button>

                        <div className="ri-configure-buttons">
                            <button type="button" onClick={closePopup}>
                                Close
                            </button>
                            <button type="button" onClick={confirmPopup}>
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {state?.isLoading && <LoadingIcon />}


        </div>
    );
};

export default ReturnReasonComponent;
