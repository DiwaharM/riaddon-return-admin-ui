import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import './policy.css'
import { getReturnPolicy, updateReturnPolicy } from "./functionality.js";
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";
import styles from "./policy.module.scss"; // Importing styles

export const UpdatePolicy = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const initialState = {
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false,
        name: '',
        action: '',
        condition: '',
        returnNotAllowed: false,
        exchangeNotAllowed: false,
        refund: false,
        refundType: '',
        type: '',
        condition: [],

    };

    const [state, setState] = useState(initialState);

    console.log("UpdatePolicy", state)

    const conditionExamples = [
        { title: "Country", example: "Country is 'India'" },
        { title: "FullFillMentStatus", example: "The FullFillMentStatus is 'FULFILLED', with the value entered in uppercase to indicate that the order has been completed." },
        { title: "Order Tag", example: "OrderTag includes 'VIP'" },
        { title: "Product Tags", example: "ProductTags contain 'sale'" },
        { title: "Days Since Delivery", example: "Delivery Date is less than 10 days" },
        { title: "Days Since Order", example: "Order Date is more than 5 days ago" },
        { title: "Customer Tag", example: "CustomerTag includes 'repeat-customer'" },
        { title: "Price", example: "Price is greater than 100" },
        { title: "Variant ID", example: "VariantId equals '1234567890'" },
    ];

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate);
        getReturnPolicy(id, setState)
    }, []);

    const handleFieldChange = (fieldName, value) => {
        setState(prevState => ({
            ...prevState,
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
        navigate('/policies');
    };
    const handleChangeOptions = (e) => {

        const { name, checked } = e.target;
        setState(prevState => ({
            ...prevState,
            [name]: checked
        }));
    };

    const handleAddCondition = () => {
        setState((prevState) => ({
            ...prevState,
            condition: [...prevState.condition, { type: '', operator: '', value: '' }],
        }));
    };


    const handleRemoveCondition = (index) => {
        setState((prev) => ({
            ...prev,
            condition: prev.condition.filter((_, idx) => idx !== index)
        }));
    };

    const handleConditionChange = (index, field, value) => {
        setState((prevState) => {
            const updatedConditions = [...prevState.condition];
            updatedConditions[index] = {
                ...updatedConditions[index],
                [field]: value,
            };

            return {
                ...prevState,
                condition: updatedConditions
            };
        });
    };

    const handleSaveChange = async () => {
        const requiredFields = ['name'];
        const isAnyFieldEmpty = requiredFields.some(field => state[field] === "");

        if (isAnyFieldEmpty) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }

        let updatedAction = "";
        if (state?.exchangeNotAllowed && state?.returnNotAllowed) {
            updatedAction = "Not Allowed";
        } else if (state?.exchangeNotAllowed) {
            updatedAction = "Exchange Not Allowed";
        } else if (state?.returnNotAllowed) {
            updatedAction = "Return Not Allowed";
        }

        // const refundType = state.refund ? "Original Payment Method" : "";

        let validationPopup = false
        if (state?.exchangeNotAllowed && state?.returnNotAllowed) {
            validationPopup = false;
        }


        if (state?.condition && Array.isArray(state.condition)) {

            if (state?.condition?.length === 0) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                })),
                    validationPopup = true;
                return;
            }

            const hasInvalidCondition = state.condition.some(list =>
                !list.type?.trim() || !list.operator?.trim() || !list.value?.trim()
            );
            console.log("hasInvalidCondition", hasInvalidCondition);

            if (hasInvalidCondition) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                }));
                validationPopup = true;

                return;
            }
        }

        setState(prevState => ({
            ...prevState,
            action: updatedAction || prevState.action,
            validationPopup: validationPopup,
            showSuccessPopup: !validationPopup,
        }));

        // Prepare condition lists by removing unwanted properties
        const conditionLists = state.condition.map(condition => {
            const { __typename, _id, ...rest } = condition;
            return rest;
        });

        const input = {
            name: state?.name || '',
            action: updatedAction || '',
            // refund: refundType || '',
            condition: conditionLists || '',
        };

        console.log("validationPopup", validationPopup);

        if (validationPopup === false) {
            updateReturnPolicy(id, input, setState);
        }
    };



    return (
        <div className="ri-retrun-portal-page">


            <div className="ri-portal-save-button-reason" >
                <button onClick={handleBack} className="portal-back">Back</button>
                <button onClick={handleSaveChange} className="portal-save">Update</button>
            </div>

            {/* {state.showSuccessPopup && <SuccessPopup onClose={handleClosePopup} />} */}

            {state.showSuccessPopup && <ConfirmPopupPackage
                onClose={handleClosePopup}
                navigateLink={'policies'}
            />}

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
                    <h1>Policies</h1>
                </div>
                <div className="ri-portal-content" >
                    <p>Add Policies</p>
                </div>
            </div>

            <div className="package-template-page">
                <div className="package-template-form">
                    <div className="form-group">
                        <label>Policies Name</label>
                        <input
                            type="text"
                            name="name"
                            value={state.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            placeholder="Enter name"
                        />
                    </div>

                    <div>Parameter</div>

                    <div className="displayFlex-conditions">
                        <div className="conditionWidth75">
                            {(state?.condition && state?.condition?.map((conditionList, index) => (

                                <>


                                    <div key={index} className="ri-policy-flex">

                                        <div className="add-remove-policy">
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveCondition(index)}
                                            >
                                                x
                                            </button>
                                        </div>
                                        <select
                                            className="ri-condition-type"
                                            name="type"
                                            value={conditionList.type}
                                            onChange={(e) =>
                                                handleConditionChange(index, 'type', e.target.value)
                                            }
                                        >
                                            <option disabled value="">
                                                Select
                                            </option>
                                            <option value="country">Country</option>
                                            <option value="fullFillmentStatus">FullFillMentStatus</option>
                                            <option value="orderTag">OrderTag</option>
                                            <option value="productTags">ProductTags</option>
                                            <option value="deliveryDate">Days Since Delivery</option>
                                            <option value="orderDate">Days Since Order</option>
                                            <option value="customerTag">CustomerTag</option>
                                            <option value="price">Price</option>
                                            <option value="variantId">VariantId</option>
                                        </select>

                                        <select
                                            className="ri-condition-operator"
                                            name="operator"
                                            value={conditionList.operator}
                                            onChange={(e) =>
                                                handleConditionChange(index, 'operator', e.target.value)
                                            }
                                        >
                                            <option disabled value="">
                                                Select
                                            </option>
                                            {(conditionList.type !== "deliveryDate" && conditionList.type !== "orderDate") && (
                                                <option value="equal">Equal</option>
                                            )}
                                            {(conditionList.type !== "variantId" && conditionList.type !== "deliveryDate" && conditionList.type !== "orderDate" && conditionList.type !== "price") && (
                                                <option value="not-Equal">Not Equal</option>
                                            )}
                                            {(conditionList.type === "deliveryDate" || conditionList.type === "orderDate" || conditionList.type === 'price') && (
                                                <>
                                                    <option value="lessThen">Less Than</option>
                                                    <option value="moreThen">More Than</option>
                                                    <option value="moreThenEqual">More Than Equal</option>
                                                    <option value="lessThenEqual">Less Than Equal</option>
                                                </>
                                            )}
                                        </select>
                                        <div className="ri-condition-value">
                                           

                                            <input
                                                type="text"
                                                name="value"
                                                value={conditionList.value}
                                                onChange={(e) => {
                                                    const val = e.target.value;

                                                    if (conditionList.type === 'price') {
                                                        // Allow only empty or positive integers
                                                        if (val === '' || (/^\d+$/.test(val))) {
                                                            handleConditionChange(index, 'value', val);
                                                        }
                                                    } else {
                                                        handleConditionChange(index, 'value', val);
                                                    }
                                                }}
                                                placeholder="Enter here"
                                            />
                                        </div>




                                    </div>
                                </>
                            )))}
                            <button type="button" onClick={handleAddCondition} className="add-condition-policy">
                                Add Condition
                            </button>

                        </div>

                        <div className="width-condition25">

                            <div className="then">Then</div>
                            <div className="chechBoxFlex">
                                <input
                                    type='checkbox'
                                    checked={state?.exchangeNotAllowed}
                                    name='exchangeNotAllowed'
                                    onChange={handleChangeOptions}

                                />
                                <div>Exchange not allowed</div>
                            </div>

                            <div className="chechBoxFlex">

                                <input
                                    type='checkbox'
                                    name='returnNotAllowed'
                                    checked={state?.returnNotAllowed}
                                    onChange={handleChangeOptions}

                                />
                                <div>Return not allowed</div>

                            </div>

                            {/* <div className="then">Refund Mode</div>

                            <div className="chechBoxFlex" >

                                <input
                                    type='checkbox'
                                    name='refund'
                                    checked={state?.refund}
                                    onChange={handleChangeOptions}
                                    disabled={state?.returnNotAllowed && state?.exchangeNotAllowed}


                                />
                                <div>Original payment method</div>

                            </div> */}


                        </div>


                    </div>
                    <div className={styles.container}>
                        <h2 className={styles.title}>📝 Condition Type Notes</h2>

                        {conditionExamples.map((item, index) => (
                            <div key={index} className={styles.exampleCard}>
                                <h4 className={styles.cardTitle}>🔹 {item.title}</h4>
                                <p className={styles.cardText}><strong>Example:</strong> {item.example}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {state.isLoading && <LoadingIcon />}
        </div>
    );
};

export default UpdatePolicy;
