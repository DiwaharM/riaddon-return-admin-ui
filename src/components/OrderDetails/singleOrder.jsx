import React from "react";
import "./order.css";
import { useEffect, useRef, useState } from "react";
import { getSingleOrderDetailsV2, returnRejectOrderStatus, updateAWBTrackingNumber, updateMarkasClosedStatus, updateMarkASReceived } from "./functionality";
import { useNavigate, useParams } from "react-router-dom";
import './order.css'
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import style from "../integration/integration.module.scss"
import styles from "./orderPopup.module.scss"
import OrderNotes from "../orderNotes/orderNotes.jsx";
import { getAllOrderNotes } from "../orderNotes/functionality.js";
import ReverseShipmentLable from "../ReverseShipmentLabel/shipmentLabel.jsx";
import IssueRefund from "../IssueRefund/issueRefund.jsx";
import ExchangeToConvert from "../ConvertToExchange/convert-exchange.jsx";
import CreateExchangePopup from "../ConvertToExchange/create-exchange.jsx";
import { getAllShipmentProviderEnabled } from "../ReverseShipmentLabel/functionality.js";
import CreateExchangeOrderReturnPopup from "../ConvertToExchange/createExchangeOrderReturn.jsx";


const SingleOrderDetails = () => {

    const { id } = useParams();

    const initialState = {
        singleOrderData: {},
        activeTab: 'uploaded',
        isLoading: false,
        awbPopup: false,
        awb: '',
        orderRejectPopup: false,
        rejectReason: '',
        blockStatus: false,
        markAsReceived: false,
        markReceivedPopup: false,
        confirmOrderRejectPopup: false,
        reverseShipmentPopup: false,
        issueRefundPopup: false,
        convertExchangePopup: false,
        createExchangePopup: false,
        shipmentProviderDetails: [],
        shipmentProviderId: '',
        awbNumber: '',
        createExchangeOrderReturnPopup: false


    };


    const [state, setState] = useState(initialState)
    const navigate = useNavigate();

    useEffect(() => {
        getSingleOrderDetailsV2(id, setState)
        getAllOrderNotes(id, setState);
        getAllShipmentProviderEnabled(setState)


    }, []);


    useEffect(() => {

        if (state?.shipmentProviderDetails.length > 0 && !state?.shipmentProviderId) {
            setState((prevState) => ({
                ...prevState,
                shipmentProviderId: prevState.shipmentProviderDetails[0]._id
            }));
        }
    }, [state?.shipmentProviderDetails]);

    const handleClickPopupAWB = () => {
        setState(prev => ({ ...prev, awbPopup: true }));

    };
    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            awbPopup: false
        }));
    };
    const handleAWBTrackingPopup = () => {
        const shipmentProviderId = state?.shipmentProviderId
        const awb = state?.singleOrderData?.awb
        updateAWBTrackingNumber(id, shipmentProviderId, awb, setState)
    }

    const closePopup = () => {
        setState((prevState) => ({
            ...prevState,
            reverseShipmentPopup: false,
        }));
    };
    const closePopupIssueRefund = () => {
        setState((prevState) => ({
            ...prevState,
            issueRefundPopup: false,
        }));
    };
    const closePopupConvertExchange = () => {
        setState((prevState) => ({
            ...prevState,
            convertExchangePopup: false,
        }));
    };
    const closePopupCreateExchangeOrder = () => {
        setState((prevState) => ({
            ...prevState,
            createExchangePopup: false, createExchangeOrderReturnPopup: false
        }));
    };
    const handleTabChange = (tab) => {
        setState(prev => ({ ...prev, activeTab: tab }));

    };
    const handleBack = () => {
        navigate('/returns');
    };
    const handleReturnReject = () => {
        setState(prev => ({ ...prev, orderRejectPopup: true }));

    };
    const handleReturnRejectRequest = () => {
        const input = {
            orderStatus: 'rejected',
            blockStatus: state?.blockStatus || false,
            rejectReason: state?.rejectReason || ''
        }

        returnRejectOrderStatus(id, input, setState)
        setState(prev => ({ ...prev, confirmOrderRejectPopup: false }));

    };
    const handleReturnRejectRequestPopup = () => {
        setState(prev => ({ ...prev, confirmOrderRejectPopup: true, orderRejectPopup: false }));

    };
    const handleMarkRecivedRequest = () => {
        const markAsReceived = state?.markAsReceived || false
        updateMarkASReceived(id, markAsReceived, setState)

    };

    const handleChangeReasonAndStatus = (event) => {
        const { name, value, type, checked } = event.target;

        setState((prevState) => ({
            ...prevState,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const renderContent = () => {
        if (state.activeTab === 'uploaded') {
            return (
                <div className="product-image">
                    {state?.singleOrderData?.imageUrl ? (
                        <img
                            src={state.singleOrderData.imageUrl}
                            alt="Uploaded product"
                            className="main-image"
                        />
                    ) : (
                        <img
                            src={require('../../assets/images/noImage.png')}
                            alt="No product available"
                            className="main-image"
                        />
                    )}
                </div>

            );
        }

        if (state.activeTab === 'original') {
            return state?.singleOrderData?.selectedItems?.map((item) => (
                <React.Fragment key={item.id}>
                    <div className="product-image">

                        {item?.image ? (
                            <img
                                src={item?.image}
                                alt="Original product"
                                className="main-image"
                            />
                        ) : (
                            <img
                                src={require('../../assets/images/noImage.png')}
                                alt="No product available"
                                className="main-image"
                            />
                        )}
                    </div>

                    <div className="product-details">
                        <p>{item.productTitle}</p>
                        <p>variant: {item.variantTitle}</p>
                        <p>Quantity: {state.singleOrderData.selectedQuantity}</p>
                    </div>
                </React.Fragment>
            ));
        }

        if (state.activeTab === 'exchange') {
            return state?.singleOrderData?.exchangeItems?.map((item) => (
                <React.Fragment key={item.id}>
                    <div className="product-image">
                        {item?.image ? (
                            <img
                                src={item?.image}
                                alt="Exchange product"
                                className="main-image"
                            />
                        ) : (
                            <img
                                src={require('../../assets/images/noImage.png')}
                                alt="No product available"
                                className="main-image"
                            />
                        )}
                    </div>

                    <div className="product-details">
                        <p>{item.productTitle}</p>
                        <p>variant: {item.variantTitle}</p>
                        <p>Quantity: {item.quantity}</p>
                    </div>
                </React.Fragment>
            ));
        }
    };


 
    const handleMarkAsClosed = () => {
        const markAsClose = true
        updateMarkasClosedStatus(id, markAsClose, setState)

    };

    // console.log("state", state)

    return (
        <div className="single-order-page">
            <div className="ri-portal-save-button-reason" >
                <button onClick={() => navigate(-1)} className="portal-back">Back</button>
            </div>

            <div className="request-Buttons">

                <button
                    onClick={handleReturnReject}
                    disabled={state?.singleOrderData?.orderStatus === 'rejected' || state?.singleOrderData?.markAsReceived === true || state?.singleOrderData?.awb || state?.singleOrderData?.refundId || state?.singleOrderData?.exchangeOrderStatus === 'completed'}

                >
                    Reject Request
                </button>

                {(state?.singleOrderData?.orderStatus !== 'rejected') && (

                    <>
                        {state?.singleOrderData?.exchangeOptionsType === 'exchangeVariantsSameProduct' && 
                        state?.singleOrderData?.orderStatus === 'open' &&
                         state?.singleOrderData?.returnType === 'return' &&
                            <button

                                onClick={() => setState((prev) => ({ ...prev, convertExchangePopup: true }))}
                            >
                                Convert to Exchange </button>
                        }

                        {(state?.singleOrderData?.orderStatus === 'open' || state?.singleOrderData?.orderStatus === 'in-progress') &&
                            (state?.singleOrderData?.returnType === 'exchange' &&
                                 state?.singleOrderData?.exchangeOrderStatus !== 'convert-return-to-exchange') && (
                                <button
                                    className={`${styles.convertButton} ${state?.singleOrderData?.exchangeOrderStatus === 'completed' ? styles.disabled : ''
                                        }`}
                                    disabled={
                                        state?.singleOrderData?.exchangeOrderStatus === 'completed' ||
                                        state?.singleOrderData?.exchangeOrderStatus === 'closed'
                                    }
                                    onClick={() => setState((prev) => ({ ...prev, createExchangePopup: true }))}
                                >
                                    Release Fulfillment Hold
                                </button>
                            )}

                        {(state?.singleOrderData?.orderStatus === 'open' || state?.singleOrderData?.orderStatus === 'in-progress') &&
                            (state?.singleOrderData?.returnType === 'exchange' &&
                                 state?.singleOrderData?.exchangeOrderStatus === 'convert-return-to-exchange') && (
                                <button
                                    className={`${styles.convertButton} ${state?.singleOrderData?.exchangeOrderStatus === 'completed' ? styles.disabled : ''
                                        }`}
                                    disabled={
                                        state?.singleOrderData?.exchangeOrderStatus === 'completed' ||
                                        state?.singleOrderData?.exchangeOrderStatus === 'closed'
                                    }
                                    onClick={() => setState((prev) => ({ ...prev, createExchangeOrderReturnPopup: true }))}
                                >
                                    Create Exchange Order
                                </button>
                            )}

                        <button
                            onClick={() => setState((prev) => ({ ...prev, reverseShipmentPopup: true }))}
                            disabled={state?.singleOrderData?.awb || state?.singleOrderData?.labelUrl || state?.singleOrderData?.refundId}
                        >
                            Reverse Shipment/label
                        </button>

                        {state?.singleOrderData?.reverseFulfillmentOrderLineItemId &&
                            <button
                                onClick={() => setState((prev) => ({ ...prev, markReceivedPopup: true }))}
                                disabled={state?.singleOrderData?.markAsReceived === true}
                            >
                                <span>
                                    {state?.singleOrderData?.markAsReceived === true
                                        ? "Received"
                                        : "Mark as received"}
                                </span>
                            </button>}

                        {state?.singleOrderData?.returnType === 'exchange'
                            && state?.singleOrderData?.status === 'completed' &&
                            <button
                                onClick={() =>
                                    setState((prev) => ({ ...prev, issueRefundPopup: true }))
                                }
                                disabled={state?.singleOrderData?.refundId}

                            >
                                Issue Refund
                            </button>
                        }

                        {state?.singleOrderData?.status === 'completed'
                            && state?.singleOrderData?.returnType === 'return' &&
                            <button
                                onClick={() => setState((prev) => ({ ...prev, issueRefundPopup: true }))}
                                disabled={state?.singleOrderData?.refundId}

                            >

                                Issue Refund
                            </button>
                        }

                        <button
                            onClick={() => handleMarkAsClosed()}
                            disabled={state?.singleOrderData?.orderStatus === 'manually-closed' || state?.singleOrderData?.orderStatus === 'rejected'}
                        >
                            Mark as closed
                        </button>
                    </>
                )}

            </div>

            <div className="order-details-container">

                <div className="order-info">
                    <div className="info-item">
                        <span>Order </span>
                        <span>#{state?.singleOrderData?.orderNo}</span>
                    </div>
                    <div className="info-item">
                        <span>Request Type: </span>
                        <span>{state?.singleOrderData?.returnType}</span>
                    </div>
                    <div className="info-item">
                        <span>Status: </span>
                        <span>{state?.singleOrderData?.orderStatus}</span>
                    </div>
                    <div className="info-item">
                        <span>Reason: </span>
                        <span>{state?.singleOrderData?.reasonLabel}</span>
                    </div>

                    {state?.singleOrderData?.selectedItems &&
                     state?.singleOrderData?.selectedItems?.map(item => (
                        <div className="info-item">
                            <span>Item cost: </span>
                            <span>₹{item?.price}</span>
                        </div>
                    ))}

                    {state?.singleOrderData?.refundType &&
                        <div className="info-item">
                            <span>Refund method: </span>
                            <span>{state?.singleOrderData?.refundType}</span>
                        </div>}

                    <div className="info-item">
                        <span>AWB/Tracking Number: </span>
                        <span onClick={handleClickPopupAWB}>
                            <button>Edit</button>
                        </span>
                    </div>
                    <div className="info-item">
                        <span>Payment Method: </span>
                        <span>{state?.singleOrderData?.paymentMode}</span>
                    </div>

                    {state?.singleOrderData?.orderStatus === 'rejected' &&
                        <div className="info-item">
                            <span>Re-request: </span>
                            <span>{state?.singleOrderData?.blockStatus === true ? 'Allowed' : 'Not allowed'}</span>
                        </div>
                    }

                    {state?.singleOrderData?.exchangeOrderId &&
                     state?.singleOrderData?.returnType === 'exchange' &&
                      <>
                     <div><h4>Exchange Details</h4></div>
                        <div className="info-item">
                            <span>Exchange OrderID: </span>
                            <span>{state?.singleOrderData?.exchangeOrderId}</span>
                        </div>
                        </>
                    }

                    {state?.singleOrderData?.refundId &&
                        <>
                            <div><h4>Refund Details</h4></div>

                            <div className="info-item">
                                <span>Refund-Type: </span>
                                <span>{(state?.singleOrderData?.IssueRefundtype === 'original-payment-method' || state?.singleOrderData?.IssueRefundtype === 'shopify') ? 'shopify' : state?.singleOrderData?.IssueRefundtype}</span>
                            </div>

                            <div className="info-item">
                                <span>Refund-Amount: </span>
                                <span>{state?.singleOrderData?.finalRefundAmount}</span>
                            </div>

                            <div className="info-item">
                                <span>Refund-Status: </span>
                                <span>Refunded</span>
                            </div>
                        </>
                    }

                </div>

                <div className="return-request-buttons">

                    <div className="product-info">
                        <div className="image-tabs">
                            <button
                                className={`imagetab ${state.activeTab === 'uploaded' ? 'active' : ''}`}
                                onClick={() => handleTabChange('uploaded')}
                            >
                                Uploaded
                            </button>
                            <button
                                className={`imagetab ${state.activeTab === 'original' ? 'active' : ''}`}
                                onClick={() => handleTabChange('original')}
                            >
                                Original
                            </button>
                            {state?.singleOrderData?.returnType === 'exchange' && (
                                <button
                                    className={`imagetab ${state.activeTab === 'exchange' ? 'active' : ''}`}
                                    onClick={() => handleTabChange('exchange')}
                                >
                                    Exchange
                                </button>
                            )}
                        </div>
                        <div className="content">{renderContent()}</div>
                    </div>
                </div>
            </div>

            <div className="shopinfo-notes">
                <div className="shipping-info">
                    <div className="shipping-item">
                        <span>Name: </span>
                        <span>{state?.singleOrderData?.customerName}
                        </span>
                    </div>
                    <div className="shipping-item">
                        <span>Phone No: </span>
                        <span>{state?.singleOrderData?.shippingAddress?.phone}</span>
                    </div>
                    <div className="shipping-item">
                        <span>Email: </span>
                        <span>{state?.singleOrderData?.email}</span>
                    </div>
                    <div className="shipping-item">
                        <span>Shipping Address:</span>
                        <div className="shipping-addres-flex">
                            <span>{state?.singleOrderData?.shippingAddress?.address}</span>
                            <span>{state?.singleOrderData?.shippingAddress?.province}</span>
                            <span>{state?.singleOrderData?.shippingAddress?.city}</span>
                            <span>{state?.singleOrderData?.shippingAddress?.zip}</span>
                        </div>
                    </div>


                    {state?.singleOrderData?.type === 'upi' &&
                        <div className="shipping-item">
                            <span>UPI ID: </span>
                            <span>{state?.singleOrderData?.upiId || ''}</span>
                        </div>}

                    {state?.singleOrderData?.type === 'bank' &&
                        <>
                            <div className="shipping-item">
                                <span>Account Number: </span>
                                <span>{state?.singleOrderData?.accountNumber || ''}</span>
                            </div>

                            <div className="shipping-item">
                                <span>Account Number: </span>
                                <span>{state?.singleOrderData?.accountNumber || ''}</span>
                            </div>
                            <div className="shipping-item">
                                <span>IFSC Code: </span>
                                <span>{state?.singleOrderData?.ifscCode || ''}</span>
                            </div>
                            <div className="shipping-item">
                                <span>Beneficiary Name: </span>
                                <span>{state?.singleOrderData?.beneficiaryName || ''}</span>
                            </div>
                        </>
                    }



                </div>

                <div className={styles.notesContainerFlex}>
                    <OrderNotes
                        id={id}
                        email={state?.singleOrderData?.email}
                        returnOrderNumber={state?.singleOrderData?.returnOrderNumber}
                        notesData={state.notesData}
                        getAllNotes={() => getAllOrderNotes(id, setState)}

                    />
                </div>

            </div>

            <div>

            </div>
            {state?.isLoading && <LoadingIcon />}


            {state?.issueRefundPopup && (
                <IssueRefund
                    id={id}
                    data={state?.singleOrderData}
                    getAllNotes={() => getAllOrderNotes(id, setState)}
                    onClose={() => closePopupIssueRefund()}
                    getSingleOrder={() => getSingleOrderDetailsV2(id, setState)}

                />

            )}

            {state?.convertExchangePopup && (
                <ExchangeToConvert
                    id={id}
                    data={state?.singleOrderData}
                    getAllNotes={() => getAllOrderNotes(id, setState)}
                    onClose={() => closePopupConvertExchange()}
                    getSingleOrder={() => getSingleOrderDetailsV2(id, setState)}

                />

            )}

            {state?.createExchangePopup && (
                <CreateExchangePopup
                    id={id}
                    data={state?.singleOrderData}
                    getAllNotes={() => getAllOrderNotes(id, setState)}
                    onClose={() => closePopupCreateExchangeOrder()}
                    getSingleOrder={() => getSingleOrderDetailsV2(id, setState)}

                />

            )}

            {state?.createExchangeOrderReturnPopup && (
                <CreateExchangeOrderReturnPopup
                    id={id}
                    data={state?.singleOrderData}
                    getAllNotes={() => getAllOrderNotes(id, setState)}
                    onClose={() => closePopupCreateExchangeOrder()}
                    getSingleOrder={() => getSingleOrderDetailsV2(id, setState)}

                />

            )}

            {state?.awbPopup && (
                <div className={style.popupOverlay}>
                    <div className={style.popupContainer}>
                        <h2 className={style.popupTitle}>AWB/Tracking Number</h2>
                        <input
                            type="text"
                            className={styles.dropDownInput}
                            value={state?.singleOrderData?.awb}
                            placeholder="AWB Tracking Number"
                            readOnly
                        />



                        <div className={styles.AwbFlexSelect}>
                            <label> Select Carrier</label>
                            <select
                                className={styles.dropDownInput}
                                value={state?.shipmentProviderId}
                                onChange={(e) => setState({
                                    ...state,
                                    shipmentProviderId: e.target.value
                                })}
                            >
                                {state?.shipmentProviderDetails?.map((wh) => (
                                    <option key={wh._id} value={wh._id}>
                                        {wh.title}
                                    </option>
                                ))}
                            </select>
                        </div>


                        <div className={style.buttonContainer}>
                            <button className={style.cancelButton} onClick={handleClosePopup}>Cancel</button>
                            <button className={style.saveButton}
                                disabled={state?.singleOrderData?.isAWBGenerated || !state?.singleOrderData?.awb}
                                onClick={handleAWBTrackingPopup}>Update</button>
                        </div>
                    </div>
                </div>
            )}

            {state?.orderRejectPopup &&
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContainer}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>Reject Request</h2>
                            <button onClick={() => setState(prev => ({ ...prev, orderRejectPopup: false }))}
                                className={styles.closeButton}>&times;</button>
                        </div>
                        <p className={styles.modalDescription}>
                            Reject the request submitted by the customer with reason
                        </p>
                        <div className={styles.inputGroup}>
                            <label htmlFor="rejection-reason" className={styles.inputLabel}>
                                Enter the reason for rejection (optional)
                            </label>
                            <input
                                type="text"
                                id="rejectReason"
                                className={styles.inputField}
                                onChange={handleChangeReasonAndStatus}
                                value={state.rejectReason}
                                name="rejectReason"
                                placeholder="E.g. Clear pictures are not uploaded"
                            />
                        </div>
                        <div className={styles.checkboxGroup}>
                            <input type="checkbox"
                                id="blockStatus"
                                name="blockStatus"
                                value="blockStatus"
                                checked={state?.blockStatus}
                                onChange={handleChangeReasonAndStatus}
                                className={styles.checkbox}
                            />
                            <label htmlFor="allow-resubmit" className={styles.checkboxLabel}>
                                Allow the customers to submit request again
                            </label>
                        </div>
                        <button
                            // disabled={state?.blockStatus === false}
                            onClick={handleReturnRejectRequestPopup}
                            className={styles.rejectButton}>Reject Request</button>
                    </div>
                </div>}


            {state?.confirmOrderRejectPopup &&
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContainer}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>Are you sure ?</h2>
                            <button onClick={() => setState(prev => ({ ...prev, confirmOrderRejectPopup: false }))}
                                className={styles.closeButton}>&times;</button>
                        </div>
                        <p className={styles.modalDescription}>
                            Do you want to proceed with the request ?
                        </p>

                        <div className={styles.yesNoConfim}>
                            <button
                                onClick={handleReturnRejectRequest}
                                className={styles.rejectButton}>Yes,Reject</button>
                            <button
                                onClick={() => setState(prev => ({ ...prev, confirmOrderRejectPopup: false }))}
                                className={styles.rejectButton}>No</button>
                        </div>


                    </div>
                </div>}


            {state?.markReceivedPopup &&
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContainer}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>Mark As Received</h2>
                            <button onClick={() => setState(prev => ({ ...prev, markReceivedPopup: false }))} className={styles.closeButton}>&times;</button>
                        </div>


                        <div className={styles.checkboxGroup}>
                            <input type="checkbox"
                                id="markAsReceived"
                                name="markAsReceived"
                                value="markAsReceived"
                                checked={state?.markAsReceived}
                                onChange={handleChangeReasonAndStatus}
                                className={styles.checkbox}
                            />
                            <label htmlFor="allow-resubmit" className={styles.checkboxLabel}>
                                Restock the item in store inventory
                            </label>
                        </div>
                        <button
                            disabled={state?.markAsReceived === false}
                            onClick={handleMarkRecivedRequest}
                            className={styles.rejectButton}>
                            Mark as Received</button>
                    </div>
                </div>}

            {state?.reverseShipmentPopup &&
                <ReverseShipmentLable
                    orderNo={state?.singleOrderData?.orderNo}
                    orderId={id}
                    onClose={() => closePopup()}
                    getSingle={() => getSingleOrderDetailsV2(id, setState)}
                    getAllNotes={() => getAllOrderNotes(id, setState)}
                    getSingleOrder={() => getSingleOrderDetailsV2(id, setState)}



                />
            }
        </div>
    );
};

export default SingleOrderDetails;
