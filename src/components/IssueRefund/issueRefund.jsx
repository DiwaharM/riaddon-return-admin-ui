import React, { useEffect, useState } from 'react';
import styles from './issue.module.scss';
import { createPayoutLinksUsingContactDetails, getAllEnabledPaymentProvider, refundCalculate, refundCreate } from './functionality';
import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';

const IssueRefund = ({ id, data, onClose, getAllNotes, getSingleOrder }) => {

    const [formState, setFormState] = useState({

        refundMethodType: '',
        isLoading: false,
        markAsRefunded: false,
        deductRestockingFee: false,
        restockingFeeType: 'percentage',
        restockingFeeValue: '',
        reverseShipmentCostValue: '',
        adjustRefundAmountValue: '',
        forwardShipmentValue: '',
        deductTaxesFromRefund: false,
        taxesFromRefundAmount: '',
        refundDetails: null,
        detection: 0,
        total: 0,
        adjustRefundAmount: false,
        reverseShipmentCost: false,
        forwardShipmentCost: false,
        refundCreateDetails: null,
        issueMarkasPopup: false,
        providerId: "",
        selectedProviderId: "",
        paymentProviderDetails: null,
        issueCloseErrorPopup: false,
        refundAmountZeroError: "A refund of ₹0 is not allowed. Please enter a valid amount."
    });


    console.log("formState", formState)

    

    useEffect(() => {
        refundCalculate(id, setFormState);
        getAllEnabledPaymentProvider(setFormState)

   
        
 
       
    }, [id]);



    useEffect(() => {
        calculateTotals();
    }, [
        formState.restockingFeeValue,
        formState.reverseShipmentCostValue,
        formState.adjustRefundAmountValue,
        formState.forwardShipmentValue,
        formState.taxesFromRefundAmount,
    ]);


    useEffect(() => {

        if (formState?.paymentProviderDetails?.length > 0 && !formState.selectedProviderId) {
            setFormState((prevState) => ({
                ...prevState,
                selectedProviderId: prevState.paymentProviderDetails[0]._id // Set default carrier
            }));
        }
    }, [formState.paymentProviderDetails]);




    const calculateTotals = () => {
        const {
            restockingFeeValue,
            reverseShipmentCostValue,
            adjustRefundAmountValue,
            forwardShipmentValue,
            taxesFromRefundAmount,
            refundDetails,
            restockingFeeType,
            reverseShipmentCostType,
            adjustRefundAmountType,
            forwardShipmentCostType,
            taxesFromRefundType
        } = formState;

        let deductions = 0;
        const maximumRefundable = refundDetails?.Refund?.[0]?.amount || 0;

        // Handle Restocking Fee
        if (restockingFeeType === 'percentage') {
            deductions += (parseFloat(restockingFeeValue || 0) / 100) * maximumRefundable;
        } else {
            deductions += parseFloat(restockingFeeValue || 0);
        }

        // Handle Reverse Shipment Cost
        if (reverseShipmentCostType === 'percentage') {
            deductions += (parseFloat(reverseShipmentCostValue || 0) / 100) * maximumRefundable;
        } else {
            deductions += parseFloat(reverseShipmentCostValue || 0);
        }

        // Handle Adjust Refund Amount
        if (adjustRefundAmountType === 'percentage') {
            deductions += (parseFloat(adjustRefundAmountValue || 0) / 100) * maximumRefundable;
        } else {
            deductions += parseFloat(adjustRefundAmountValue || 0);
        }

        // Handle Forward Shipment Cost
        if (forwardShipmentCostType === 'percentage') {
            deductions += (parseFloat(forwardShipmentValue || 0) / 100) * maximumRefundable;
        } else {
            deductions += parseFloat(forwardShipmentValue || 0);
        }

        // Handle Taxes from Refund
        if (taxesFromRefundType === 'percentage') {
            deductions += (parseFloat(taxesFromRefundAmount || 0) / 100) * maximumRefundable;
        } else {
            deductions += parseFloat(taxesFromRefundAmount || 0);
        }

        // Calculate the total refund
        // const totalRefund = maximumRefundable - deductions;
        const totalRefund = (maximumRefundable - deductions) < 0 ? 0 : (maximumRefundable - deductions);

        console.log("totalRefund", totalRefund)
    

        setFormState((prev) => ({
            ...prev,
            detection: deductions,
            total: totalRefund,
        }));
    };


 



    const handleInputChange = (key, value) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };
    

    const handleSaveData = () => {

 

        const [refundData] = formState?.refundDetails?.Refund
        const [{ amount }] = formState?.refundDetails?.Refund
        console.log("amount", amount)

        const input = {
            restockingFees: formState?.restockingFeeValue.toString() || "0",
            restockingFeesType: formState?.restockingFeeType || "",
            forwardShippingCost: formState?.forwardShipmentValue || "0",
            refundTax: formState?.taxesFromRefundAmount || "0",
            calculatedRefundAmount: formState?.detection.toString() || "0",
            finalRefundAmount: formState?.total.toString() === "0" ? amount : formState?.total.toString() || "0",
            reverseShipmentAmount: formState?.reverseShipmentCostValue.toString() || "0",
            adjustRefundAmount: formState?.adjustRefundAmountValue.toString() || "0",
            IssueRefundtype: formState?.refundMethodType || "",
            parentId: refundData?.parentId || '',
            gateway: refundData?.gateway || '',
            currency: refundData?.currency || '',
            kind: refundData?.kind || '',

        }
        console.log("input", input)


        if (formState?.refundMethodType === "paymentLink" || formState?.refundMethodType === "direct") {

            console.log("direct working")

            const providerId = formState?.selectedProviderId
            createPayoutLinksUsingContactDetails(id, providerId, input, setFormState, getAllNotes, onClose, getSingleOrder)
        } else {
            refundCreate(id, input, setFormState, getAllNotes, onClose, getSingleOrder)

        }

        // onClose()

    };

    return (
        <div>
            {formState?.refundDetails?.error === false &&
                <div className={styles.popupOverLay}>
                    <div className={styles.dialog}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.title}>Issue Refund</h2>
                            <button className={styles.closeButton} onClick={onClose}>×</button>
                        </div>
                        <p>Select Refund Options</p>

                        <div className={styles.radioFlex}>
                            <label>
                                <input
                                    type="radio"
                                    name="refundMethodType"
                                    checked={formState.refundMethodType === 'shopify'}
                                    disabled={data?.paymentMode !== "Prepaid" && data?.paymentMode !== "COD"}
                                    onChange={() => handleInputChange('refundMethodType', 'shopify')}
                                />
                                Refund to original payment method via Shopify
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="refundMethodType"
                                    checked={formState.refundMethodType === 'manual'}
                                    disabled={data?.paymentMode !== "Prepaid"}
                                    onChange={() => handleInputChange('refundMethodType', 'manual')}
                                />
                                Mark as manually refunded
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="refundMethodType"
                                    checked={formState.refundMethodType === 'direct'}
                                    disabled={data?.paymentMode !== "Prepaid"}
                                    onChange={() => handleInputChange('refundMethodType', 'direct')}
                                />
                                Original Payment Method
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="refundMethodType"
                                    checked={formState.refundMethodType === 'paymentLink'}
                                    disabled={data?.paymentMode !== "Prepaid"}
                                    onChange={() => handleInputChange('refundMethodType', 'paymentLink')}
                                />
                                Payout Link(For COD Orders)
                            </label>
                        </div>

                        {(formState?.refundMethodType === "paymentLink" || formState?.refundMethodType === "direct") &&
                            <div className={styles.formGroup}>
                                <label>Payment Provider</label>
                                <select
                                    value={formState.selectedProviderId}
                                    onChange={(e) => setFormState({
                                        ...formState,
                                        selectedProviderId: e.target.value
                                    })}
                                >
                                    {formState?.paymentProviderDetails && formState?.paymentProviderDetails?.map((wh) => (
                                        <option key={wh.id} value={wh.id}>
                                            {wh.title}
                                        </option>
                                    ))}
                                </select>
                            </div>}

                        <div className={styles.deductFee}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={formState.deductRestockingFee}
                                    onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        handleInputChange('deductRestockingFee', isChecked);

                                        if (!isChecked) {
                                            handleInputChange('restockingFeeType', '');
                                            handleInputChange('restockingFeeValue', '');
                                        }
                                    }}
                                />
                                Deduct Restocking Fee
                            </label>
                            {formState.deductRestockingFee && (
                                <div className={styles.deductFeeLabel}>
                                    <label>
                                        <input
                                            type="radio"
                                            name="restockingFeeType"
                                            checked={formState.restockingFeeType === 'percentage'}
                                            onChange={() => {
                                                handleInputChange('restockingFeeType', 'percentage');
                                                handleInputChange('restockingFeeValue', ''); // Clear value when switching
                                            }}

                                        />
                                        Percentage
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name="restockingFeeType"
                                            checked={formState.restockingFeeType === 'flat'}
                                            onChange={() => {
                                                handleInputChange('restockingFeeType', 'flat');
                                                handleInputChange('restockingFeeValue', ''); // Clear value when switching
                                            }}

                                        />
                                        Flat
                                    </label>
                                    {/* <input
                                        type="number"
                                        placeholder="e.g. 10"
                                        min="0"
                                        // max={parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100)}
                                        max={
                                            formState?.restockingFeeType === 'percentage'
                                              ? 100
                                              : parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100)
                                          }
                                        onInput={(e) => {
                                            const value = e.target.value;
                                            const max = parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                            if (/^\d*\.?\d*$/.test(value)) {
                                                if (parseFloat(value) > max) {
                                                    e.target.value = max; // forcefully clamp it to max
                                                    handleInputChange('restockingFeeValue', max);
                                                } else {
                                                    handleInputChange('restockingFeeValue', value);
                                                }
                                            }
                                        }}
                                        onKeyDown={(e) => {
                                            if (['-', 'e', '+'].includes(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        onWheel={(e) => e.target.blur()}
                                        className={styles.textField}
                                    /> */}
                                    <input
                                        type="number"
                                        placeholder="e.g. 10"
                                        min="0"
                                        value={formState?.restockingFeeValue || ''} // bind value to state
                                        max={
                                            formState?.restockingFeeType === 'percentage'
                                                ? 99.99
                                                : parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100)
                                        }
                                        onInput={(e) => {
                                            const value = e.target.value;
                                            const isValid = /^\d*\.?\d*$/.test(value);
                                            const max =
                                                formState?.restockingFeeType === 'percentage'
                                                    ? 99.99
                                                    : parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                            if (isValid) {
                                                const numericValue = parseFloat(value);
                                                if (numericValue > max) {
                                                    e.target.value = max;
                                                    handleInputChange('restockingFeeValue', max);
                                                } else {
                                                    handleInputChange('restockingFeeValue', numericValue);
                                                }
                                            }
                                        }}
                                        onKeyDown={(e) => {
                                            if (['-', 'e', '+'].includes(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        onWheel={(e) => e.target.blur()}
                                        className={styles.textField}
                                    />


                                </div>
                            )}
                        </div>

                        <div className={styles.deductFee}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={formState.reverseShipmentCost}

                                    onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        handleInputChange('reverseShipmentCost', isChecked);

                                        if (!isChecked) {
                                            handleInputChange('reverseShipmentCostValue', '');
                                        }
                                    }}
                                />
                                Deduct Reverse Shipment Cost
                            </label>
                            {formState.reverseShipmentCost && (
                                <input
                                    type="number"
                                    placeholder="₹ 0.00"
                                    value={formState.reverseShipmentCostValue}
                                    max={formState?.refundDetails?.Refund[0]?.amount || '100'}

                                    onInput={(e) => {
                                        const value = e.target.value;
                                        const max = parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                        if (/^\d*\.?\d*$/.test(value)) {
                                            if (parseFloat(value) > max) {
                                                e.target.value = max; // forcefully clamp it to max
                                                handleInputChange('reverseShipmentCostValue', max);
                                            } else {
                                                handleInputChange('reverseShipmentCostValue', value);
                                            }
                                        }
                                    }}



                                    onKeyDown={(e) => {
                                        if (['-', 'e', '+'].includes(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}

                                    onWheel={(e) => e.target.blur()}
                                    className={styles.textField}
                                />
                            )}
                        </div>

                        <div className={styles.deductFee}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={formState.adjustRefundAmount}

                                    onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        handleInputChange('adjustRefundAmount', isChecked);

                                        if (!isChecked) {
                                            handleInputChange('adjustRefundAmountValue', '');
                                        }
                                    }}
                                />
                                Adjust Refund Amount
                            </label>
                            {formState.adjustRefundAmount && (
                                <input
                                    type="number"
                                    placeholder="₹ 0.00"
                                    value={formState.adjustRefundAmountValue}
                                    max={formState?.refundDetails?.Refund[0]?.amount || '100'}


                                    onInput={(e) => {
                                        const value = e.target.value;
                                        const max = parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                        if (/^\d*\.?\d*$/.test(value)) {
                                            if (parseFloat(value) > max) {
                                                e.target.value = max; // forcefully clamp it to max
                                                handleInputChange('adjustRefundAmountValue', max);
                                            } else {
                                                handleInputChange('adjustRefundAmountValue', value);
                                            }
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (['-', 'e', '+'].includes(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                    className={styles.textField}
                                />
                            )}
                        </div>

                        <div className={styles.deductFee}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={formState.forwardShipmentCost}

                                    onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        handleInputChange('forwardShipmentCost', isChecked);

                                        if (!isChecked) {
                                            handleInputChange('forwardShipmentValue', '');
                                        }
                                    }}
                                />
                                Deduct Forward Shipment Cost
                            </label>
                            {formState.forwardShipmentCost && (
                                <input
                                    type="number"
                                    placeholder="₹ 0.00"
                                    value={formState.forwardShipmentValue}
                                    max={parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100)}
                                    onInput={(e) => {
                                        const value = e.target.value;
                                        const max = parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                        if (/^\d*\.?\d*$/.test(value)) {
                                            if (parseFloat(value) > max) {
                                                e.target.value = max; // forcefully clamp it to max
                                                handleInputChange('forwardShipmentValue', max);
                                            } else {
                                                handleInputChange('forwardShipmentValue', value);
                                            }
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (['-', 'e', '+'].includes(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                    className={styles.textField}
                                />
                            )}
                        </div>

                        <div className={styles.deductFee}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={formState.deductTaxesFromRefund}

                                    onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        handleInputChange('deductTaxesFromRefund', isChecked);

                                        if (!isChecked) {
                                            handleInputChange('taxesFromRefundAmount', '');
                                        }
                                    }}
                                />
                                Deduct Taxes from Refund
                            </label>
                            {formState.deductTaxesFromRefund && (
                                <input
                                    type="number"
                                    placeholder="₹ 0"
                                    value={formState.taxesFromRefundAmount}
                                    max={parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100)}
                                    onInput={(e) => {
                                        const value = e.target.value;
                                        const max = parseFloat(formState?.refundDetails?.Refund[0]?.amount || 100);

                                        if (/^\d*\.?\d*$/.test(value)) {
                                            if (parseFloat(value) > max) {
                                                e.target.value = max; // forcefully clamp it to max
                                                handleInputChange('taxesFromRefundAmount', max);
                                            } else {
                                                handleInputChange('taxesFromRefundAmount', value);
                                            }
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (['-', 'e', '+'].includes(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                    className={styles.textField}
                                />
                            )}
                        </div>

                        <div className={styles.AmountBackround}>
                            <div className={styles.AmountCalculateFlex}>
                                <div>Calculated Refund Amount</div>
                                {formState?.refundDetails?.Refund?.map((item, index) => (
                                    <div key={index}>₹{item.amount}</div>
                                ))}
                            </div>
                            <div className={styles.AmountCalculateFlex}>
                                <div>Total Deduction</div>
                                <div>₹{formState.detection.toFixed(2)}</div>
                            </div>
                            <div className={styles.AmountCalculateFlex}>
                                <div>Final Refund Amount</div>

                                {/* {formState.total.toFixed(2) === "0.00" ? (
                                    formState?.refundDetails?.Refund?.map((item, index) => (
                                        <div key={index}>₹{item.amount}</div>
                                    ))
                                ) : (
                                    <div>₹{formState.total.toFixed(2)}</div>
                                )} */}

                                <>
                                    {
                                        parseFloat(formState.total.toFixed(2)) <= 0 ? (
                                            formState?.refundDetails?.Refund?.map((item, index) => {
                                                const amount = parseFloat(item?.amount);
                                                const detection = parseFloat(formState?.detection?.toFixed(2));
                                                return (
                                                    <div key={index}>₹{amount > detection ? amount.toFixed(2) : "0.00"}</div>
                                                );
                                            })
                                        ) : (
                                            <div>₹{parseFloat(formState?.total?.toFixed(2)).toFixed(2)}</div>
                                        )
                                    }



                                </>
                            </div>

                        </div>

                        {(formState?.total?.toFixed(2) == 0 || formState?.total?.toFixed(2) <= 0) &&
                            <div className={styles.refundAmountZeroError}>{formState?.refundAmountZeroError}</div>}

                        <button className={styles.confirmButton}
                            onClick={handleSaveData}
                            disabled={!formState?.refundMethodType || formState?.total?.toFixed(2) == 0 || formState?.total?.toFixed(2) <= 0}
                        >Submit</button>



                    </div>
                    {formState?.isLoading && <LoadingIcon />}




                </div>}

            {formState?.refundDetails?.error === true &&
                <div className={styles.popupOverLay}>
                    <div className={styles.notesPopup}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.title}> Issue Refund</h2>

                            <button className={styles.closeButton} onClick={onClose}>×</button>

                        </div>
                        <div>{formState?.refundDetails?.message}</div>

                    </div>
                </div>}
        </div>
    );
};

export default IssueRefund;
