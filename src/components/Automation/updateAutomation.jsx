import React, { useEffect, useState } from "react";
import SuccessPopup from "../../savepopup.jsx";
import { useNavigate, useParams } from "react-router-dom";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { formFields, getAllLocation, getAutomation, updateAutomation } from "./functionality.js";
import style from "./automation.module.scss";
import { getAllReturnReasonWithoutCondition } from "../ReturnReason/functionality.js";
import { getAllEnabledPaymentProvider } from "../IssueRefund/functionality.js";
import { getAllPackages, getAllShipmentProviderEnabled, getAllWareHouse } from "../ReverseShipmentLabel/functionality.js";
import "./automation.css";
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";

export const UpdateAutomation = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const initialState = {
        showSuccessPopup: false,
        isLoading: false,
        validationPopup: false,
        name: '',
        selectedEventType: '',
        selectedAction: '',
        selectedActionMode: '',
        selectedReasons: [],
        selectedEventFeesList: '',
        eventDeliveryValue: '',
        paymentMode: "paymentMode",
        daySinceDelivery: "daySinceDelivery",
        selectedPaymentMode: "",
        selectedOperator: "",
        selectedProviderId: "",
        paymentProviderDetails: null,
        shipmentProviderDetails: null,
        selectedShimentProviderId: '',
        packageDetails: null,
        wareHouseDetails: null,
        packageId: "",
        wareHouseId: "",
        actionPackageConditionType: "productweight",
        actionpackageCondition: [
            {
                compareFrom: "",
                compareTo: "",
                unit: "",
                value: "",
                operator: '',
                packageId: ""
            }
        ],
        actionWarehouseConditions: [{
            locationName: "",
            locationId: "",
            wareHouseId: ""
        }],
        eventLabel: "",
        event: "",
        actionLabel: "",
        action: "",
        actionShipmentProviderId: "",
        actionPackageId: "",
        actionWarehouseId: "",
        actionPaymentProviderId: "",
        eventReasons: [],
        actionPackageConditionType: "",
        eventPaymentMode: "",
        actionWarehouseConditions: [],
        eventDeliveryOperator: "",
        eventDeliveryValue: "",
        actionModeOfPayment: "",
        actionRestockingFees: "",
        actionReverseShipmentCost: "",
        actionRefundTax: "",
        actionRestockingFees: "",
        actionRefundTax: "",
    };

    const [state, setState] = useState(initialState);

    console.log("UpdateAutomation", state);

    useEffect(() => {
        getRecurringPlanDetails(setState, navigate);
        getAllReturnReasonWithoutCondition(setState, state?.selectedEventType)
        getAllEnabledPaymentProvider(setState)
        getAllShipmentProviderEnabled(setState)
        getAllPackages(setState);
        getAllWareHouse(setState);
        getAutomation(id, setState);
        getAllLocation(setState)

    }, [state?.selectedAction]);



    const handleFieldChange = (fieldName, value) => {


        if (fieldName === "selectedEventType") {
            getAllReturnReasonWithoutCondition(setState, value)
            setState(prevState => ({
                ...prevState,
                wareHouseId: "",
                packageId: "",
                actionPackageConditionType: "",
                actionpackageCondition: [],
                actionWarehouseConditions: [],
                selectedReasons: [],
                actionRestockingFees: "",
                actionReverseShipmentCost: "",
                actionRefundTax: "",
                selectedPaymentMode: "",
                selectedOperator: "",
                selectedActionMode: '',
                eventDeliveryValue: '',
            }));

        }

        setState(prevState => {

            const updatedEventLabel = formFields?.find(event => event?.eventType === value)?.eventLabel || prevState.eventLabel;


            const updatedActionLabel = formFields
                .find(event => event.eventType === prevState.selectedEventType)
                ?.actionList.find(action => action.actionType === value)?.actionLabel || prevState.actionLabel;


            return {
                ...prevState,
                [fieldName]: value,
                eventLabel: updatedEventLabel,
                actionLabel: updatedActionLabel,
            };
        });
    };


    const handleBack = () => {
        navigate('/automation');
    };


    const getEventOptions = () => {
        return formFields.map(event => (
            <option key={event.eventType} value={event.eventType}>
                {event.eventLabel}
            </option>
        ));
    };

    const updateActionPackageCondition = (index, field, value) => {
        const updatedConditions = state.actionpackageCondition.map((condition, idx) =>
            idx === index ? { ...condition, [field]: value } : condition
        );
        setState({ ...state, actionpackageCondition: updatedConditions });
    };

    const addCondition = () => {
        const newCondition = {
            compareFrom: "",
            compareTo: "",
            unit: "",
            value: "",
            operator: "",
            packageId: ""
        };
        setState({
            ...state,
            actionpackageCondition: [...state.actionpackageCondition, newCondition],
        });
    };

    const removeCondition = (index) => {
        const updatedConditions = state.actionpackageCondition.filter((_, i) => i !== index);
        setState({ ...state, actionpackageCondition: updatedConditions });

    };

    // const updateActionWareHouseCondition = (index, field, value) => {
    //     const updatedConditions = [...state.actionWarehouseConditions];
    //     updatedConditions[index][field] = value;
    //     setState({ ...state, actionWarehouseConditions: updatedConditions });
    // };
    const updateActionWareHouseCondition = (index, field, value) => {
        const updatedConditions = state.actionWarehouseConditions.map((condition, idx) =>
            idx === index ? { ...condition, [field]: value } : condition
        );
        setState({ ...state, actionWarehouseConditions: updatedConditions });
    };
    const addConditionWareHouse = () => {
        const newCondition = {
            locationName: "",
            locationId: "",
            wareHouseId: ""
        };
        setState({
            ...state,
            actionWarehouseConditions: [...state.actionWarehouseConditions, newCondition],
        });
    };

    const removeWareHouseCondition = (index) => {
        const updatedConditions = state.actionWarehouseConditions.filter((_, i) => i !== index);
        setState({ ...state, actionWarehouseConditions: updatedConditions });

    };


    const getActionOptions = () => {
        const selectedEvent = formFields.find(event => event.eventType === state.selectedEventType);

        return {
            actions: selectedEvent?.actionList?.map(action => (
                <option key={action.actionType} value={action.actionType}>
                    {action.actionLabel}
                </option>
            )) || [],
            actionModes: selectedEvent?.actionModePayment?.map(mode => (
                <option key={mode.value} value={mode.value}>
                    {mode.value}
                </option>
            )) || [],

            eventPaymentModes: selectedEvent?.eventPaymentModeType?.map(mode => (
                <option key={mode.value} value={mode.value}>
                    {mode.value}
                </option>
            )) || [],
            operatorListMode: selectedEvent?.operatorList?.map(mode => (
                <option key={mode.value} value={mode.value}>
                    {mode.type}
                </option>
            )) || [],

        };
    };



    const handleSaveChange = async () => {



        const showValidationPopup = () => {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
        };

        const isFieldEmpty = (fields) => fields.some(field => state[field] === "");


        const requiredFields = ['name', 'selectedEventType', 'selectedAction'];
        if (isFieldEmpty(requiredFields)) {
            showValidationPopup();
            return;
        }

        const validateReturnOrExchangeRequest = () => {
            if (!state.selectedShimentProviderId ||
                !state.wareHouseId || !state.packageId) {
                return false;
            }

            if (state?.actionPackageConditionType === "productweight" &&
                state?.actionpackageCondition?.length > 0) {
                console.log("productweight")
                const hasInvalidCondition = state?.actionpackageCondition.filter(reason => {

                    const isInvalid = [
                        reason.compareFrom,
                        reason.compareTo,
                        reason.packageId,
                        reason.unit,
                    ].some(field => field === "" || field === null || field === undefined);


                    return isInvalid;
                });

                if (hasInvalidCondition.length > 0) {
                    return false;

                }
            }

            if (state?.actionPackageConditionType === "productTag" &&
                state?.actionpackageCondition?.length > 0) {
                console.log("productTag")
                const hasInvalidCondition = state?.actionpackageCondition.filter(reason => {

                    const isInvalid = [
                        reason.packageId,
                        reason.value,
                        reason.operator
                    ].some(field => field === "" || field === null || field === undefined);


                    return isInvalid;
                });

                if (hasInvalidCondition.length > 0) {
                    return false;

                }
            }


            if (state?.actionWarehouseConditions?.length > 0) {
                console.log("actionWarehouseConditions")

                const hasInvalidCondition = state?.actionWarehouseConditions.filter(reason => {
                    const isInvalid = [
                        reason.locationName,
                        reason.locationId,
                        reason.wareHouseId
                    ].some(field => field === "" || field === null || field === undefined);


                    return isInvalid;
                });

                if (hasInvalidCondition.length > 0) {
                    return false;

                }

            }

            return true;
        };

        const validateSelectedReasons = () => {
            console.log("validateSelectedReasons")
            return state?.selectedReasons?.length > 0 &&
                state?.selectedReasons?.some(reason =>
                    !reason.label || !reason.reasonId
                );
        };

        const validateShipmentReturnOrExchange = (requiredFields) => {
            if (isFieldEmpty(requiredFields)) return false;
            if (!state.selectedProviderId) return false;
            return true;
        };

        if (state.selectedEventType === "return-request" ||
            state.selectedEventType === "exchange-request") {
            if (!validateReturnOrExchangeRequest()) {
                showValidationPopup();
                return;
            }
        }

        if (validateSelectedReasons()) {
            showValidationPopup();
            return;
        }

        if ((state.selectedEventType === "shipment-return-request" ||
            state.selectedEventType === "return-item-markAs-received" ||
            state.selectedEventType === "shipment-exchange-request") &&
            state.selectedAction === "issue-refund") {
            const shipmentFields = [
                'eventDeliveryValue', 'daySinceDelivery', 'selectedOperator', 'selectedPaymentMode',
                'paymentMode', 'selectedActionMode'
            ];

            if (!validateShipmentReturnOrExchange(shipmentFields)) {
                showValidationPopup();
                return;
            }
        }


        const updatedReasons = state?.selectedReasons?.map(({ __typename, _id, ...rest }) => rest);
        const updatedPackage = state?.actionpackageCondition?.map(({ __typename, _id, ...rest }) => rest);
        const updatedWareHouse = state?.actionWarehouseConditions?.map(({ __typename, _id, ...rest }) => rest);

        const updatedPackageList = updatedPackage?.map((item, index) => ({
            compareFrom: item?.compareFrom || '',
            compareTo: item?.compareTo || '',
            unit: item?.unit || '',
            value: item?.value || '',
            operator: item?.operator || '',
            packageId: item?.packageId || ''
        })) || []



        const input = {
            name: state?.name || '',
            eventLabel: state?.eventLabel || '',
            event: state?.selectedEventType || '',
            actionLabel: state?.actionLabel || '',
            action: state?.selectedAction || '',
            actionShipmentProviderId: state?.selectedShimentProviderId || '',
            actionPackageId: state?.packageId || '',
            actionWarehouseId: state?.wareHouseId || '',
            actionPaymentProviderId: state?.selectedProviderId || '',
            eventReasons: updatedReasons || [],
            actionPackageConditionType: state?.actionPackageConditionType || '',
            eventPaymentMode: state?.selectedPaymentMode || '',
            actionPackageConditions: updatedPackageList || [],
            actionWarehouseConditions: updatedWareHouse || [],
            eventDeliveryOperator: state?.selectedOperator || '',
            eventDeliveryValue: state?.eventDeliveryValue || '',
            actionModeOfPayment: state?.selectedActionMode || '',
            actionRestockingFees: state?.actionRestockingFees || '0',
            actionReverseShipmentCost: state?.actionReverseShipmentCost || '0',
            actionRefundTax: state?.actionRefundTax || '0',

        }

        console.log("input", input)

        updateAutomation(id, input, setState);
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: true,
        }));


    };
    const handleClosePopup = () => {
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: false,
        }));
    };
    return (
        <div className={style.automationMainPage}>

            {state.showSuccessPopup && <ConfirmPopupPackage
                onClose={handleClosePopup}
                navigateLink={'automation'}
            />}

            <div className={style.saveButtonsFlex}>
                <button onClick={handleBack} className={style.backButton}>Back</button>
                <button onClick={handleSaveChange} className={style.saveButton}>Update</button>
            </div>

            {state.validationPopup && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <div className="popup-message">Please fill  all fields.</div>
                        <button
                            className="close-popup-button"
                            onClick={() => setState(prevState => ({ ...prevState, validationPopup: false }))}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            <div className={style.boxShadow}>
                <div className={style.formGroups}>
                    <label>Automation Name</label>
                    <input
                        type="text"
                        name="name"
                        value={state.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Enter name"
                    />
                </div>

                <div className={style.automation100}>
                    <div className={style.automation50}>
                        <div className={style.formGroup}>
                            <label>Select Event</label>
                            <select
                                value={state.selectedEventType}
                                onChange={(e) => handleFieldChange('selectedEventType', e.target.value)}
                            >
                                <option value="">Select Event</option>
                                {getEventOptions()}
                            </select>
                        </div>

                        {state.selectedEventType && (
                            <div className={style.reasonSelect}>
                                <label>Select Reasons</label>
                                <div className={style.checkboxGroup}>
                                    {state?.reasondata &&
                                        state?.reasondata?.map((reason) => (
                                            <div key={reason._id} className={style.checkboxItem}>
                                                <input
                                                    type="checkbox"
                                                    id={reason._id}
                                                    value={reason._id}
                                                    checked={state.selectedReasons?.some(selectedReason => selectedReason.reasonId === reason._id) || false}
                                                    onChange={(e) => {
                                                        const isChecked = e.target.checked;
                                                        setState(prevState => {
                                                            const selectedReasons = isChecked
                                                                ? [
                                                                    ...prevState.selectedReasons,
                                                                    { reasonId: reason._id, label: reason.reasonTitle }
                                                                ]
                                                                : prevState.selectedReasons.filter(selectedReason => selectedReason.reasonId !== reason._id);

                                                            return { ...prevState, selectedReasons };
                                                        });
                                                    }}
                                                />
                                                <label htmlFor={reason._id}>{reason.reasonLabel}</label>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        )}



                        {(state?.selectedEventType === "shipment-exchange-request"
                            || state?.selectedEventType === "shipment-return-request"
                            || state.selectedEventType === "return-item-markAs-received") &&
                            state.selectedAction === "issue-refund" &&
                            <div className={style.paymentType}>


                                <div className={style.flexPaymentMode}>
                                    <div>{state.paymentMode}</div>
                                    <select
                                        value={state.selectedPaymentMode}
                                        onChange={(e) => handleFieldChange('selectedPaymentMode', e.target.value)}
                                    >
                                        <option value="">selectMode</option>

                                        {getActionOptions().eventPaymentModes}
                                    </select>
                                </div>

                                <div className={style?.deleviryDateFlex}>
                                    <div>{state.daySinceDelivery}</div>
                                    <select
                                        value={state.selectedOperator}
                                        onChange={(e) => handleFieldChange('selectedOperator', e.target.value)}
                                    >
                                        <option value="">select</option>

                                        {getActionOptions().operatorListMode}
                                    </select>

                                    <input
                                        type="text"
                                        name="eventDeliveryValue"
                                        value={state.eventDeliveryValue}
                                        onChange={(e) => handleFieldChange('eventDeliveryValue', e.target.value)}
                                        placeholder="Enter eventDeliveryValue"
                                    />
                                </div>

                            </div>
                        }
                    </div>

                    <div className={style.automation50}>

                        <div className={style.formGroup}>
                            <label>Select Action</label>
                            <select
                                value={state.selectedAction}
                                onChange={(e) => handleFieldChange('selectedAction', e.target.value)}
                            >
                                <option value="">Select Action</option>
                                {getActionOptions().actions}
                            </select>
                        </div>

                        {(state?.selectedEventType === "shipment-exchange-request"
                            || state?.selectedEventType === "shipment-return-request"
                            || state.selectedEventType === "return-item-markAs-received") &&
                            state?.selectedAction === "issue-refund" &&
                            getActionOptions().actionModes.length > 0 && (
                                <>
                                    <div className={style.formGroup}>
                                        <label>Select Action Mode Payment</label>
                                        <select
                                            value={state.selectedActionMode}
                                            onChange={(e) => handleFieldChange('selectedActionMode', e.target.value)}
                                        >
                                            <option value="">Select Action Mode Payment</option>
                                            {getActionOptions().actionModes}
                                        </select>
                                    </div>


                                    {(state?.selectedActionMode === "payout-link" || state?.selectedActionMode === "direct-payout") &&
                                        <div className={style.formGroup}>
                                            <label>Payment Provider</label>
                                            <select
                                                value={state.selectedProviderId}
                                                onChange={(e) => setState({
                                                    ...state,
                                                    selectedProviderId: e.target.value
                                                })}
                                            >
                                                {state?.paymentProviderDetails &&
                                                    state?.paymentProviderDetails?.map((wh) => (
                                                        <option key={wh.id} value={wh.id}>
                                                            {wh.title}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>}

                                    <div className={style.formGroupsFeesList}>
                                        <label>Deduct restocking fee</label>
                                        <input
                                            type="number"
                                            name="actionRestockingFees"
                                            value={state.actionRestockingFees}
                                            onChange={(e) => handleFieldChange('actionRestockingFees', e.target.value)}
                                            placeholder="Enter actionRestockingFees"
                                        />
                                    </div>

                                    <div className={style.formGroupsFeesList}>
                                        <label>Deduct taxes from refund</label>
                                        <input
                                            type="number"
                                            name="actionReverseShipmentCost"
                                            value={state.actionReverseShipmentCost}
                                            onChange={(e) => handleFieldChange('actionReverseShipmentCost', e.target.value)}
                                            placeholder="Enter actionRestockingFees"
                                        />
                                    </div>

                                    <div className={style.formGroupsFeesList}>
                                        <label>Deduct reverse shipment cost</label>
                                        <input
                                            type="number"
                                            name="actionRefundTax"
                                            value={state.actionRefundTax}
                                            onChange={(e) => handleFieldChange('actionRefundTax', e.target.value)}
                                            placeholder="Enter actionRefundTax"
                                        />
                                    </div>

                                </>

                            )}



                        {(state.selectedEventType === "return-request" ||
                            state.selectedEventType === "exchange-request") &&
                            state?.selectedAction === "label-generate" &&
                            <>
                                <div className={style.formGroup}>
                                    <label>Shipment Provider</label>
                                    <select
                                        value={state.selectedShimentProviderId}
                                        onChange={(e) => setState({
                                            ...state,
                                            selectedShimentProviderId: e.target.value
                                        })}
                                    >
                                        {state?.shipmentProviderDetails &&
                                            state?.shipmentProviderDetails?.map((wh) => (
                                                <option key={wh.id} value={wh.id}>
                                                    {wh.title}
                                                </option>
                                            ))}
                                    </select>
                                </div>

                                <div className={style.formGroup}>
                                    <label>Default Package</label>
                                    <select
                                        value={state.packageId}
                                        onChange={(e) => setState({
                                            ...state,
                                            packageId: e.target.value
                                        })}
                                    >
                                        <option value="" disabled>
                                            Select Package
                                        </option>
                                        {state?.packageDetails &&
                                            state?.packageDetails?.map((wh) => (
                                                <option key={wh.id} value={wh.id}>
                                                    {wh.name}
                                                </option>
                                            ))}
                                    </select>
                                </div>

                                <div>
                                    <div className={style.formGroup}>
                                        <label>If Then Package template is</label>
                                        <select
                                            value={state.actionPackageConditionType}
                                            onChange={(e) => handleFieldChange("actionPackageConditionType", e.target.value)}
                                        >
                                            <option value="">
                                                Select condition
                                            </option>
                                            <option value="productweight">Product Weight</option>
                                            <option value="productTag">Product Tag</option>
                                        </select>
                                    </div>

                                    {/* Product Weight Condition */}
                                    {state.actionPackageConditionType === "productweight" && (
                                        <>

                                            <div className={style.conditionText}>is between unit</div>


                                            {state?.actionpackageCondition?.length > 0 &&
                                                <div className={style.FlexLabelWeight}>
                                                    <div className={style.widthTitleWeigth}> Weight From</div>
                                                    <div  className={style.widthTitleWeigth}> Weight To</div>
                                                    <div  className={style.widthTitleWeigth}> Unit</div>
                                                    <div  className={style.widthTitleWeigth}> Assigned Package</div>
                                                </div>}
                                            {state.actionpackageCondition.map((condition, index) => (
                                                <div key={index} className={style.packageCondition}>
                                                  <input
                                                        type="text"
                                                        placeholder="Compare From"
                                                        value={condition.compareFrom}
                                                        onChange={(e) => {
                                                            const value = e.target.value;
                                                            // Allow only numbers and decimals
                                                            if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
                                                                updateActionPackageCondition(index, "compareFrom", value);
                                                            }
                                                        }}
                                                    />

                                                    <input
                                                        type="text"
                                                        placeholder="Compare To"
                                                        value={condition.compareTo}
                                                        onChange={(e) => {
                                                            const value = e.target.value;
                                                            // Allow only numbers and decimals
                                                            if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
                                                                updateActionPackageCondition(index, "compareTo", value);
                                                            }
                                                        }}
                                                    />
                                                    <select
                                                        value={condition.unit}
                                                        onChange={(e) => updateActionPackageCondition(index, "unit", e.target.value)}
                                                    >
                                                        <option value="" disabled>
                                                            Select Unit
                                                        </option>
                                                        <option value="kg">kg</option>
                                                        <option value="g">g</option>
                                                        <option value="oz">oz</option>
                                                        <option value="lb">lb</option>
                                                    </select>
                                                    <select
                                                        value={condition.packageId}
                                                        onChange={(e) => updateActionPackageCondition(index, "packageId", e.target.value)}
                                                    >
                                                        <option value="">select</option>

                                                        {state?.packageDetails &&
                                                            state?.packageDetails?.map((wh) => (
                                                                <option key={wh.id} value={wh.id}>
                                                                    {wh.name}
                                                                </option>
                                                            ))}
                                                    </select>
                                                    {/* {index !== 0 && ( */}
                                            <div className={style.removeConditionButtonWidth}>

                                                    <button
                                                        className={style.removeConditionButton}
                                                        onClick={() => removeCondition(index)}
                                                    >
                                                        x
                                                    </button>
                                                </div>

                                                    {/* )} */}
                                                </div>
                                            ))}
                                            <button className={style.addConditionButton} onClick={addCondition}>
                                                Add Condition
                                            </button>
                                        </>
                                    )}

                                    {/* Product Tag Condition */}
                                    {state.actionPackageConditionType === "productTag" && (
                                        <>
                                            {state?.actionpackageCondition?.length > 0 &&
                                                <div className={style.FlexLabelTag}>
                                                    <div className={style.widthTitleTag}> Operator</div>
                                                    <div className={style.widthTitleTag}> Enter Tag</div>
                                                    <div className={style.widthTitleTag}> Assigned Package</div>
                                                </div>}
                                            {state.actionpackageCondition.map((condition, index) => (
                                                <div key={index} className={style.packageCondition}>
                                                    <select
                                                        value={condition.operator || ""}
                                                        onChange={(e) => updateActionPackageCondition
                                                            (index, "operator", e.target.value)}
                                                    >
                                                        <option value="" disabled>
                                                            Select Operator
                                                        </option>
                                                        <option value="is">Is</option>
                                                        <option value="contains">Contains</option>
                                                    </select>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter Tag"
                                                        value={condition.value || ""}
                                                        onChange={(e) => updateActionPackageCondition
                                                            (index, "value", e.target.value)}
                                                    />
                                                    <select
                                                        value={condition.packageId}
                                                        onChange={(e) => updateActionPackageCondition(index, "packageId", e.target.value)}
                                                    >
                                                        <option value="">select</option>

                                                        {state?.packageDetails &&
                                                            state?.packageDetails?.map((wh) => (
                                                                <option key={wh.id} value={wh.id}>
                                                                    {wh.name}
                                                                </option>
                                                            ))}
                                                    </select>
                                                    {/* {index !== 0 && ( */}
                                            <div className={style.removeConditionButtonWidth}>

                                                    <button
                                                        className={style.removeConditionButton}
                                                        onClick={() => removeCondition(index)}
                                                    >
                                                        x
                                                    </button>
                                                </div>

                                                    {/* )} */}
                                                </div>
                                            ))}
                                            <button className={style.addConditionButton} onClick={addCondition}>
                                                Add Condition
                                            </button>
                                        </>
                                    )}
                                </div>



                                <div className={style.formGroup}>
                                    <label> Default Ware House</label>
                                    <select
                                        value={state.wareHouseId}
                                        onChange={(e) => setState({
                                            ...state,
                                            wareHouseId: e.target.value
                                        })}
                                    >
                                        <option value="" disabled>
                                            Select Ware House
                                        </option>
                                        {state?.wareHouseDetails &&
                                            state?.wareHouseDetails?.map((wh) => (
                                                <option key={wh.id} value={wh.id}>
                                                    {wh.warehouseName}
                                                </option>
                                            ))}
                                    </select>
                                </div>

                                {state?.actionWarehouseConditions && state?.actionWarehouseConditions?.length > 0 &&
                                    <div className={style.FlexLabelWareLocation}>
                                        <div className={style.widthTitleWareHouse}>Select WareHouse</div>
                                        <div className={style.widthTitleWareHouse}> WareHouse Id</div>
                                        <div className={style.widthTitleWareHouse}> Default WareHouse</div>
                                    </div>}


                                {state?.actionWarehouseConditions &&
                                    state?.actionWarehouseConditions?.map((condition, index) => (
                                        <div key={index} className={style.wareHouseCondition}>

                                            <select
                                                value={condition.locationName}
                                                onChange={(e) => updateActionWareHouseCondition
                                                    (index, "locationName", e.target.value)}
                                            >
                                                <option value="">select</option>

                                                {state?.locationData &&
                                                    state?.locationData?.map((wh) => (
                                                        <option key={wh.id} value={wh.locationName}>
                                                            {wh.locationName}
                                                        </option>
                                                    ))}
                                            </select>

                                            <select
                                                value={condition.locationId}
                                                onChange={(e) => updateActionWareHouseCondition
                                                    (index, "locationId", e.target.value)}
                                            >
                                                <option value="">select</option>

                                                {state?.locationData &&
                                                    state?.locationData?.map((wh) => (
                                                        <option key={wh.id} value={wh.locationId}>
                                                            {wh.locationId}
                                                        </option>
                                                    ))}
                                            </select>
                                            <select
                                                value={condition.wareHouseId}
                                                onChange={(e) => updateActionWareHouseCondition
                                                    (index, "wareHouseId", e.target.value)}

                                            >
                                                <option value="">select</option>

                                                {state?.wareHouseDetails &&
                                                    state?.wareHouseDetails?.map((wh) => (
                                                        <option key={wh.id} value={wh.id}>
                                                            {wh.warehouseName}
                                                        </option>
                                                    ))}
                                            </select>
                                            {/* {index !== 0 && ( */}
                                            
                                            <div className={style.removeConditionButtonWareHouseWidth}>
                                            <button
                                                className={style.removeConditionButton}
                                                onClick={() => removeWareHouseCondition(index)}
                                            >
                                                x
                                            </button>
                                            </div>
                                          
                                            {/* )} */}
                                        </div>
                                    ))}
                                <button className={style.addConditionButton} onClick={addConditionWareHouse}>
                                    Add Condition
                                </button>
                            </>

                        }


                    </div>
                </div>
            </div>

            {state.isLoading && <LoadingIcon />}
        </div>
    );
};

export default UpdateAutomation;
