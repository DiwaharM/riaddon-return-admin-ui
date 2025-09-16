import React, { useEffect, useState } from "react";
import styles from "./label.module.scss"; // Importing styles
import {
    getAllPackages,
    getAllShipmentLabelWithWithOrderNo,
    getAllShipmentProviderEnabled,
    getAllWareHouse,
    reverseShipmentCreation,
} from "./functionality";
import { createPackages, createPackagesV1 } from "../Packages/functionality";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import ConfirmPopup from "../shared/confirm-popup.jsx";

const ReverseShipmentLabel = ({ orderId, orderNo, onClose, getAllNotes, getSingleOrder }) => {

    const [state, setState] = useState({
        orderDetails: [],
        packageDetails: [],
        wareHouseDetails: [],
        selectedRows: [],
        shipmentProviderDetails: [],
        isLoading: false,
        showPopup: false,
        showPopupSelectCarrier: false,
        selectedWarehouse: "",
        selectedPackage: "newPackage",
        customPackageDetails: {
            length: "",
            width: "",
            height: "",
            dimensionsUnit: "in",
            weight: "",
            weightUnit: "g",
            templateName: "",
            addToTemplate: false,



        },
        selectedCarrirer: "",
        carrier: '',
        paymentOption: '',
        orderNo: orderNo,
        showTablePopup: true,
        popup: true,
        showSuccessPopup: false,
        message: ''

    });


    console.log("selectedPackage", state)

    useEffect(() => {
        getAllShipmentLabelWithWithOrderNo(orderNo, setState);
        getAllPackages(setState);
        getAllWareHouse(setState);
        getAllShipmentProviderEnabled(setState)
    }, [orderNo]);



    const handlePaymentOptionChange = (e) => {
        setState((prevState) => ({
            ...prevState,
            paymentOption: e.target.value,
        }));
    };

    const isFormValid = () => {
        if (!state.selectedWarehouse) return false;

        if (state.selectedPackage && state.selectedPackage !== 'newPackage') {
            const packageDetails = selectedPackageDetails;
            if (!packageDetails || !packageDetails.length || !packageDetails.width || !packageDetails.height || !packageDetails.weight) {
                return false;
            }
        }

        if (state.selectedPackage === 'newPackage') {
            const customPackage = state.customPackageDetails;
            if (!customPackage.length || !customPackage.width || !customPackage.height || !customPackage.weight || !customPackage.weightUnit || !customPackage.dimensionsUnit) {
                return false;
            }
            if (!customPackage.addToTemplate || !customPackage.templateName) {
                return false;
            }
        }

        return true;
    };




    const handleSelectRow = (id) => {
        setState((prevState) => ({
            ...prevState,
            selectedRows: prevState.selectedRows.includes(id)
                ? prevState.selectedRows.filter((rowId) => rowId !== id)
                : [...prevState.selectedRows, id],

        }));
    };

    const handleSelectAll = () => {
        setState((prevState) => ({
            ...prevState,
            selectedRows:
                prevState.selectedRows.length === prevState.orderDetails.length
                    ? []
                    : prevState.orderDetails.map((row) => row._id),
        }));
    };

    const handleConfirm = () => {
        setState((prevState) => ({
            ...prevState,
            showPopup: true,
        }));
    };

    useEffect(() => {
        if (state.wareHouseDetails.length > 0) {
            setState((prevState) => ({
                ...prevState,
                selectedWarehouse: prevState.wareHouseDetails[0].id
            }));
        }
        if (state.shipmentProviderDetails.length > 0 && !state.carrier) {
            setState((prevState) => ({
                ...prevState,
                carrier: prevState.shipmentProviderDetails[0]._id // Set default carrier
            }));
        }
    }, [state.wareHouseDetails, state.shipmentProviderDetails]);

    const handlePopupClose = () => {
        onClose()

        setState((prevState) => ({
            ...prevState,
            showPopup: false,

        }));

    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setState((prevState) => ({
            ...prevState,
            customPackageDetails: {
                ...prevState.customPackageDetails,
                [name]: type === 'checkbox' ? checked : value
            }
        }));
    };

    // Handle the package selection
    const handlePackageChange = (e) => {
        const selectedPackage = e.target.value;
        setState((prevState) => ({
            ...prevState,
            selectedPackage
        }));
    };

    const selectedPackageDetails = state?.packageDetails.find(pkg => pkg._id === state.selectedPackage);

    const handleSubmit = () => {


        if (state.selectedPackage == 'newPackage') {
            const input = {
                name: state?.customPackageDetails?.templateName,
                length: state?.customPackageDetails?.length,
                width: state?.customPackageDetails?.width,
                height: state?.customPackageDetails?.height,
                dimensionsUnit: state?.customPackageDetails?.dimensionsUnit,
                weight: state?.customPackageDetails?.weight,
                weightUnit: state?.customPackageDetails?.weightUnit,
            }

            createPackagesV1(input, setState, getAllPackages)
        }


        setState((prevState) => ({
            ...prevState,
            showPopupSelectCarrier: true,
            showPopup: false,
            showTablePopup: false

        }));
    };

    const handleSubmitReverseShipement = () => {
        const input = {
            orderIds: state?.selectedRows,
            packageId: state?.selectedPackage,
            warehouseId: state?.selectedWarehouse,
            orderNo: state?.orderNo,
            paymentOption: state?.paymentOption,
            shipmentProviderId: state?.carrier

        }

        console.log(input, "handleSubmitReverseShipement")
        reverseShipmentCreation(input, setState, getAllNotes, getSingleOrder, onClose)

    }

    const onCloseAll = () => {
        onClose()

        console.log("state", state)
        setState((prevState) => ({
            ...prevState,
            popup: false,
            showPopup: false,
            showTablePopup: false,
            showPopupSelectCarrier: false
        }));
    }

    const handleClosePopup = () => {
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: false,
        }));
    };

    return (

        <>
            {state.popup &&
                <div className={styles.modalOverlay}>
                    {state.showTablePopup && (

                        <div className={styles.modal}>
                            <div className={styles.modalHeader}>
                                <h2>Create Reverse Shipment</h2>
                                <button className={styles.closeButton} onClick={() => onCloseAll()}>×</button>
                            </div>
                            <p>Select the requests from the same order for which you want to combine shipment:</p>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    state.selectedRows.length === state.orderDetails.length &&
                                                    state.orderDetails.length > 0
                                                }
                                                onChange={handleSelectAll}
                                            />
                                        </th>
                                        <th>RON</th>
                                        <th>Type</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {state.orderDetails.map((row) => (
                                        <tr key={row._id}>
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    checked={state.selectedRows.includes(row._id)}
                                                    onChange={() => handleSelectRow(row._id)}
                                                />
                                            </td>
                                            <td>{row.returnOrderNumber}</td>
                                            <td>{row.returnType}</td>
                                            <td>{row.reasonTitle}</td>
                                            <td>{row.orderStatus}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className={styles.confirmFlex}>
                                <button
                                    className={styles.confirmButton}
                                    onClick={handleConfirm}
                                    disabled={state.selectedRows.length === 0}
                                >
                                    Confirm/Update
                                </button>
                            </div>
                        </div>
                    )}

                    {state.showPopup && (
                        <div className={styles.modalOverlay}>
                            <div className={styles.modal}>
                                <div className={styles.modalHeader}>
                                    <h2>Product Weight and Dimension</h2>
                                    <button className={styles.closeButton} onClick={handlePopupClose}>
                                        ×
                                    </button>
                                </div>
                                {/* Warehouse and Package Template selection */}
                                <div className={styles.formGroup}>
                                    <label>Warehouse</label>
                                    <select
                                        value={state.selectedWarehouse}
                                        onChange={(e) => setState({
                                            ...state,
                                            selectedWarehouse: e.target.value
                                        })}
                                    >
                                        {state.wareHouseDetails.map((wh) => (
                                            <option key={wh.id} value={wh.id}>
                                                {wh.warehouseName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Package Templates</label>
                                    <select
                                        value={state.selectedPackage}
                                        onChange={handlePackageChange}
                                    >
                                        <option value="">Select Package Template</option>
                                        {state.packageDetails.map(pkg => (
                                            <option key={pkg.id} value={pkg._id}>
                                                {pkg.name}
                                            </option>
                                        ))}
                                        <option value="newPackage">New Custom Package</option>
                                    </select>
                                </div>

                                {/* Display selected package details */}
                                {state.selectedPackage && state.selectedPackage !== 'newPackage' && selectedPackageDetails && (
                                    <div>
                                        <h3>Package Details</h3>
                                        {/* Display read-only fields for package details */}
                                        <div className={styles.diplayGrid}>
                                            <div className={styles.formGroup}>
                                                <label>Length</label>
                                                <input type="number" value={selectedPackageDetails.length} readOnly />
                                            </div>
                                            <div className={styles.formGroup}>
                                                <label>Width</label>
                                                <input type="number" value={selectedPackageDetails.width} readOnly />
                                            </div>
                                            <div className={styles.formGroup}>
                                                <label>Height</label>
                                                <input type="number" value={selectedPackageDetails.height} readOnly />
                                            </div>
                                            <div className={styles.formGroup}>
                                                <label>Unit</label>
                                                <select value={selectedPackageDetails.dimensionsUnit} disabled>
                                                    <option value="in">in</option>
                                                    <option value="cm">cm</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>Weight Unit</div>
                                        <div className={styles.diplayGrid}>
                                            <div className={styles.formGroup}>
                                                <label>Weight</label>
                                                <input type="number" value={selectedPackageDetails.weight} readOnly />
                                            </div>
                                            <div className={styles.formGroup}>
                                                <label>Unit</label>
                                                <select value={selectedPackageDetails.weightUnit} disabled>
                                                    <option value="g">g</option>
                                                    <option value="kg">kg</option>
                                                    <option value="oz">oz</option>
                                                    <option value="lb">lb</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Custom package inputs */}
                                {state.selectedPackage === 'newPackage' && (
                                    <div>
                                        <h3>Custom Package Details</h3>
                                        <div>
                                            <div>Dimensions Unit</div>
                                            <div className={styles.diplayGrid}>
                                                <div className={styles.formGroup}>
                                                    <label>Length</label>
                                                    <input
                                                        type="number"
                                                        name="length"
                                                        value={state.customPackageDetails.length}
                                                        placeholder="Length"
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className={styles.formGroup}>
                                                    <label>Width</label>
                                                    <input
                                                        type="number"
                                                        name="width"
                                                        value={state.customPackageDetails.width}
                                                        placeholder="Width"
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className={styles.formGroup}>
                                                    <label>Height</label>
                                                    <input
                                                        type="number"
                                                        name="height"
                                                        value={state.customPackageDetails.height}
                                                        placeholder="Height"
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className={styles.formGroup}>
                                                    <label>Unit</label>
                                                    <select
                                                        name="unit"
                                                        value={state.customPackageDetails.dimensionsUnit}
                                                        onChange={handleInputChange}
                                                    >
                                                        <option value="in">in</option>
                                                        <option value="cm">cm</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>Weight Unit</div>
                                            <div className={styles.diplayGrid}>
                                                <div className={styles.formGroup}>
                                                    <label>Weight</label>
                                                    <input
                                                        type="number"
                                                        name="weight"
                                                        value={state.customPackageDetails.weight}
                                                        placeholder="Weight"
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className={styles.formGroup}>
                                                    <label>Weight Unit</label>
                                                    <select
                                                        name="weightUnit"
                                                        value={state.customPackageDetails.weightUnit}
                                                        onChange={handleInputChange}
                                                    >
                                                        <option value="g">g</option>
                                                        <option value="kg">kg</option>
                                                        <option value="oz">oz</option>
                                                        <option value="lb">lb</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className={styles.formGroup}>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        name="addToTemplate"
                                                        checked={state.customPackageDetails.addToTemplate}
                                                        onChange={handleInputChange}
                                                    />
                                                    Add to package template
                                                </label>
                                                {state.customPackageDetails.addToTemplate && (
                                                    <input
                                                        type="text"
                                                        name="templateName"
                                                        value={state.customPackageDetails.templateName}
                                                        placeholder="Template Name"
                                                        onChange={handleInputChange}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <button
                                    className={styles.confirmButton}
                                    onClick={handleSubmit}
                                    disabled={!isFormValid() || !state?.selectedPackage} // Disable button if form is not valid
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    )}

                    {state.showPopupSelectCarrier && (
                        <div className={styles.modal}>
                            <div className={styles.modalContent}>
                                <div className={styles.modalHeader}>
                                    <h2 className={styles.heading}>Issue Shipping Label</h2>
                                    <span className={styles.closeBtn} onClick={() => setState(prev => ({ ...prev, showPopupSelectCarrier: false, showPopup: true }))}>
                                        &times;
                                    </span>
                                </div>


                                <div className={styles.label}>Select preferred option:</div>

                                <div className={styles.disFlexRadio}>

                                    <div className={styles.radioContentFlex}>
                                        <div>Paid by Merchant</div>
                                        <div>Your Shopify/carrier account will be charged</div>
                                    </div>
                                    <input
                                        className={styles.radioWidth}
                                        type="radio"
                                        name="paymentOption"
                                        value="merchant"
                                        checked={state?.paymentOption === "merchant"}
                                        onChange={handlePaymentOptionChange}
                                    />

                                </div>


                                <div className={styles.formGroupCarrier}>
                                    <label>Select carrier:</label>
                                    <select
                                        value={state.carrier}
                                        onChange={(e) => setState({
                                            ...state,
                                            carrier: e.target.value
                                        })}
                                    >
                                        {state.shipmentProviderDetails.map((wh) => (
                                            <option key={wh._id} value={wh._id}>
                                                {wh.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button className={styles.confirmButton}
                                    disabled={!state?.paymentOption}
                                    onClick={handleSubmitReverseShipement}>
                                    Proceed
                                </button>

                            </div>
                        </div>
                    )}




                </div>
            }

            {state?.showSuccessPopup &&
                <ConfirmPopup
                    onClose={handleClosePopup}
                    message={state?.message}

                />
            }
            {state.isLoading && <LoadingIcon />}

        </>

    );
};

export default ReverseShipmentLabel;
