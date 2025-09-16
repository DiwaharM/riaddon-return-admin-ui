import React, { useEffect, useState } from "react";
import './returnportal.css';
import { createReturnPortal, getSingleReturnPortal, returnPortalReset, tabForm, updateShopStatus } from "./functionality";
import SuccessPopup from "../../savepopup.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { getSingleSetting, updateSettingsDisplay} from "../settings/settings.functionality.js";
import styles from './portal.module.scss'
import { getShopDetails } from "../Account/functionality.js";
export const ReturnPortalComponent = () => {


    const data = {
        title: '',
        leftContent: '',
        cardTitle: '',
        cardButtonLabel: '',
        orderNumberPlaceHolder: '',
        orderNumberInfo: '',
        emailPlaceHolder: '',
        showSuccessPopup: false,
        isLoading: false,
        refundContent: '',
        selectedIndex: 0,
        itemSelectionPageTitle: '',
        reasonSelectionPageTitle: '',
        returnAndExchangePageTitle: '',
        exchangeCardTitle: '',
        returnCardTitle: '',
        refundTitle: '',
        originalPaymentTitle: '',
        exchangeValueTitle: '',
        exchangeOptionTitle: '',
        exchangeReviewTitle: '',
        exchangeReviewPaymentLabel: '',
        itemValueLabel: '',
        priceDifferenceLabel: '',
        totalDueLabel: '',
        totalRefundLabel: '',
        oldProductTag: '',
        newProductTag: '',
        payNowTitle: '',
        payNowLeftContent: '',
        payNowButtonLabel: '',
        exchangeSubmittedTitle: '',
        exchangeSubmittedLeftContent: '',
        imageUploadTitle: '',
        uploadingMessage: '',
        backButtonLabel: '',
        continueButtonLabel: '',
        sumbitButtonLabel: '',
        shopMoreButtonLabel: '',
        returnSubmissionTitle: '',
        returnSubmissionLeftContent: '',
        settingData: {},
        validationPopup: false,
        copyMessage:false,
        shop:"",
        status:false,
        isEdit:true

    }

    const [state, setState] = useState(data);
    const navigate = useNavigate();

    console.log("state", state)

    useEffect(() => {
        getSingleReturnPortal(setState)
        getRecurringPlanDetails(setState, navigate)
        getSingleSetting(setState)
        getShopDetails(setState);

    }, []);


    function handleTitleChange(fieldName, value) {
        setState(prevState => ({
            ...prevState,
            [fieldName]: value,isEdit:false
        }));
    }

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };

    const handleSaveChange = async () => {

        const requiredFields = [
            'title',
            'leftContent',
            'cardTitle',
            'cardButtonLabel',
            'orderNumberPlaceHolder',
            'orderNumberInfo',
            'emailPlaceHolder',
            'refundContent',
            'itemSelectionPageTitle',
            'reasonSelectionPageTitle',
            'returnAndExchangePageTitle',
            'exchangeCardTitle',
            'returnCardTitle',
            'refundTitle',
            'originalPaymentTitle',
            'exchangeValueTitle',
            'exchangeOptionTitle',
            'exchangeReviewTitle',
            'exchangeReviewPaymentLabel',
            'itemValueLabel',
            'priceDifferenceLabel',
            'totalDueLabel',
            'totalRefundLabel',
            'oldProductTag',
            'newProductTag',
            'payNowTitle',
            'payNowLeftContent',
            'payNowButtonLabel',
            'exchangeSubmittedTitle',
            'exchangeSubmittedLeftContent',
            'imageUploadTitle',
            'uploadingMessage',
            'backButtonLabel',
            'continueButtonLabel',
            'sumbitButtonLabel',
            'shopMoreButtonLabel',
            'returnSubmissionTitle',
            'returnSubmissionLeftContent',
        ];

        const isAnyFieldEmpty = requiredFields.some(field => state[field] === "");

        if (isAnyFieldEmpty) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }


        const input = {
            title: state?.title,
            leftContent: state?.leftContent,
            cardTitle: state?.cardTitle,
            cardButtonLabel: state?.cardButtonLabel,
            orderNumberPlaceHolder: state?.orderNumberPlaceHolder,
            orderNumberInfo: state?.orderNumberInfo,
            emailPlaceHolder: state?.emailPlaceHolder,
            refundContent: state?.refundContent,
            itemSelectionPageTitle: state?.itemSelectionPageTitle,
            reasonSelectionPageTitle: state?.reasonSelectionPageTitle,
            returnAndExchangePageTitle: state?.returnAndExchangePageTitle,
            exchangeCardTitle: state?.exchangeCardTitle,
            returnCardTitle: state?.returnCardTitle,
            refundTitle: state?.refundTitle,
            originalPaymentTitle: state?.originalPaymentTitle,
            exchangeValueTitle: state?.exchangeValueTitle,
            exchangeOptionTitle: state?.exchangeOptionTitle,
            exchangeReviewTitle: state?.exchangeReviewTitle,
            exchangeReviewPaymentLabel: state?.exchangeReviewPaymentLabel,
            itemValueLabel: state?.itemValueLabel,
            priceDifferenceLabel: state?.priceDifferenceLabel,
            totalDueLabel: state?.totalDueLabel,
            totalRefundLabel: state?.totalRefundLabel,
            oldProductTag: state?.oldProductTag,
            newProductTag: state?.newProductTag,
            payNowTitle: state?.payNowTitle,
            payNowLeftContent: state?.payNowLeftContent,
            payNowButtonLabel: state?.payNowButtonLabel,
            exchangeSubmittedTitle: state?.exchangeSubmittedTitle,
            exchangeSubmittedLeftContent: state?.exchangeSubmittedLeftContent,
            imageUploadTitle: state?.imageUploadTitle,
            uploadingMessage: state?.uploadingMessage,
            backButtonLabel: state?.backButtonLabel,
            continueButtonLabel: state?.continueButtonLabel,
            sumbitButtonLabel: state?.sumbitButtonLabel,
            shopMoreButtonLabel: state?.shopMoreButtonLabel,
            returnSubmissionTitle: state?.returnSubmissionTitle,
            returnSubmissionLeftContent: state?.returnSubmissionLeftContent,

        }

        createReturnPortal(input, setState)
        setState((prev) => ({
            ...prev,
            showSuccessPopup: true,isEdit:true
        }));

    };

    const handleTabClick = (index) => {
        setState((prev) => ({
            ...prev,
            selectedIndex: index
        }));
    };

    const handleResetToDefault = () => {
        returnPortalReset(setState)
    };

    const handleToggle = (event) => {
        const newStatus = event.target.checked;
        const input = {
            status: newStatus
        }
        updateSettingsDisplay(input, setState)
    };

    const copyCode = `
     <div id="ri-returns-return-portal-wrapper"></div>
    <script async src="https://RI-returns/return_portal.js"
    data-api-key="fe05e0c7-2e0f-4842-80eb-e56619ebb552"
    data-width="1000" data-height="800" defer></script>
     `

    const proxyUrl = `https://${state?.shop}/apps/ri-return`

 
    const handleCopyProxy = () => {
        navigator.clipboard.writeText(proxyUrl).then(() => {
            setState((prev) => ({
                ...prev,
                copyMessage: true,
            }));
            
            setTimeout(() => {
                setState((prev) => ({
                    ...prev,
                    copyMessage: false,
                }));
            }, 3000);
        });
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(copyCode).then(() => {
            setState((prev) => ({
                ...prev,
                copyMessage: true,
            }));
            
            setTimeout(() => {
                setState((prev) => ({
                    ...prev,
                    copyMessage: false,
                }));
            }, 3000);
        });
    };
    

    return (
        <div className="ri-retrun-portal-page">

            <h2 className="header-subtitle-all">Return Portal</h2>

            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please fill in all fields.</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}

            {state?.showSuccessPopup && (
                <SuccessPopup onClose={handleClosePopup} />
            )}


            {state?.copyMessage &&
                <div className={styles.Copymessage}>
                    <div className={styles.Copycontent}>
                      copied!
                    </div>
                </div>}


            <div className="ri-portal-title-and-content">
                <div className="app-enable-option">
                    <div className="ri-enableapp-width">
                        <h4>Enable the App</h4>
                        <div className="ri-portal-content" >
                            <p>This section allows you to enable the App and choose whether to publish or unpublish it.</p>
                        </div>
                    </div>

                    <div className="ri-enable-app-width">
                        <div className="toggle-switch ri-reason-Exchange">
                            <input
                                type="checkbox"
                                id="toggle-status"
                                className="toggle-input"
                                checked={state?.settingData.status || false}
                                onChange={handleToggle}
                            />
                            <label htmlFor="toggle-status" className="toggle-label">
                                <span className="toggle-label-text no">No</span>
                                <span className="toggle-label-text yes">Yes</span>
                            </label>
                        </div>
                    </div>
                </div>

            </div>


            <div class="container">
                <div class="left-content">
                    <div>
                        <h4>Your Returns Portal</h4>
                        <p>Add a link to your returns portal in your website footer,returns policy page</p>
                    </div>
                   

                </div>
                
                <div className="right-content">
                    <div className="copy-code-div">
                        <div className="shop-name">
                            {proxyUrl}
                        </div>
                        <button onClick={handleCopyProxy} class="copy-btn">Copy Code</button>
                    </div>

                </div>

            </div>


            <div className="ri-portal-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h4>Returns Portal</h4>
                </div>
                <div className="ri-portal-content" >
                    <p>The place where you or your customers can place return requests</p>
                </div>
            </div>

            <div className="ri-portal-save-button" >
                <button
                 onClick={handleSaveChange}
                 disabled={state?.isEdit}
                 className="portal-save">Update
                </button>
            </div>

            <div className="portal-login">
                <div className="text1-box-width50">

                    <div className="tab-container-active">
                        {tabForm.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => handleTabClick(index)} // Handle the click
                                className={`tab-item ${state.selectedIndex === index ? 'active' : ''}`} // Apply active class
                            >
                                {item.name}
                            </div>
                        ))}
                  
                    </div>

                    <div className="title-message-edit">Enter the exact message you would like to show your customer</div>

                    <div className="grid-item">


                        {state.selectedIndex === 0 && (
                            <>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="title">Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="title"
                                            id="title"
                                            value={state?.title}
                                            onChange={(e) => handleTitleChange('title', e.target.value)}
                                            placeholder="Enter title for the Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="cardTitle">Card Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="cardTitle"
                                            id="cardTitle"
                                            value={state?.cardTitle}
                                            onChange={(e) => handleTitleChange('cardTitle', e.target.value)}
                                            placeholder="Enter title for the Card Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="cardButtonLabel">Card Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="cardButtonLabel"
                                            id="cardButtonLabel"
                                            value={state?.cardButtonLabel}
                                            onChange={(e) => handleTitleChange('cardButtonLabel', e.target.value)}
                                            placeholder="Enter title for the Card Button Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="orderNumberPlaceHolder">Order Number Input Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="orderNumberPlaceHolder"
                                            id="orderNumberPlaceHolder"
                                            value={state?.orderNumberPlaceHolder}
                                            onChange={(e) => handleTitleChange('orderNumberPlaceHolder', e.target.value)}
                                            placeholder="Enter title for the Order Number Input Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="orderNumberInfo">Order Number Input Hover Content</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="orderNumberInfo"
                                            id="orderNumberInfo"
                                            value={state?.orderNumberInfo}
                                            onChange={(e) => handleTitleChange('orderNumberInfo', e.target.value)}
                                            placeholder="Enter title for the Order Number Input Hover Content"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="emailPlaceHolder">Email Id Input Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="emailPlaceHolder"
                                            id="emailPlaceHolder"
                                            value={state?.emailPlaceHolder}
                                            onChange={(e) => handleTitleChange('emailPlaceHolder', e.target.value)}
                                            placeholder="Enter title for the Email Id Input Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title" htmlFor="leftContent">Left Content</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="leftContent"
                                            id="leftContent"
                                            value={state?.leftContent}
                                            onChange={(e) => handleTitleChange('leftContent', e.target.value)}
                                            placeholder="Enter title for the Left Content"
                                        />
                                    </div>
                                </div>
                            </>
                        )}


                        {state.selectedIndex === 1 && (
                            <div className="text-box-input">
                                <label className="portal-Page-Title">Item Selection Page</label>
                                <div className="portal-title-input">
                                    <input
                                        type="text"
                                        name="itemSelectionPageTitle"
                                        id="itemSelectionPageTitle"
                                        value={state?.itemSelectionPageTitle}
                                        onChange={(e) => handleTitleChange('itemSelectionPageTitle', e.target.value)}
                                        placeholder="Item Selection Page Title"
                                    />
                                </div>
                            </div>
                        )}



                        {state.selectedIndex === 2 && (
                            <div className="text-box-input">
                                <label className="portal-Page-Title">Reason Selection Page</label>
                                <div className="portal-title-input">
                                    <input
                                        type="text"
                                        name="reasonSelectionPageTitle"
                                        id="reasonSelectionPageTitle"
                                        value={state?.reasonSelectionPageTitle}
                                        onChange={(e) => handleTitleChange('reasonSelectionPageTitle', e.target.value)}
                                        placeholder="reasonSelectionPageTitle"
                                    />
                                </div>
                            </div>
                        )}


                        {state.selectedIndex === 3 && (
                            <>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Return/ExchangePageTitle</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="returnAndExchangePageTitle"
                                            id="returnAndExchangePageTitle"
                                            value={state?.returnAndExchangePageTitle}
                                            onChange={(e) => handleTitleChange('returnAndExchangePageTitle', e.target.value)}
                                            placeholder="pageTitle"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Exchange Card Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeCardTitle"
                                            id="exchangeCardTitle"
                                            value={state?.exchangeCardTitle}
                                            onChange={(e) => handleTitleChange('exchangeCardTitle', e.target.value)}
                                            placeholder="exchangeCardTitle"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Return Card Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="returnCardTitle"
                                            id="returnCardTitle"
                                            value={state?.returnCardTitle}
                                            onChange={(e) => handleTitleChange('returnCardTitle', e.target.value)}
                                            placeholder="returnCardTitle"
                                        />
                                    </div>
                                </div>
                            </>
                        )}


                        {state.selectedIndex === 4 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Refund Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="refundTitle"
                                            id="refundTitle"
                                            value={state?.refundTitle}
                                            onChange={(e) => handleTitleChange('refundTitle', e.target.value)}
                                            placeholder="Enter Refund Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Original Payment Card Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="originalPaymentTitle"
                                            id="originalPaymentTitle"
                                            value={state?.originalPaymentTitle}
                                            onChange={(e) => handleTitleChange('originalPaymentTitle', e.target.value)}
                                            placeholder="Enter Original Payment Card Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Refund Description</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="refundContent"
                                            id="refundContent"
                                            value={state?.refundContent}
                                            onChange={(e) => handleTitleChange('refundContent', e.target.value)}
                                            placeholder="Enter Refund Description"
                                        />
                                    </div>
                                </div>
                            </>
                        )}


                        {state.selectedIndex === 5 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Return Submission Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="returnSubmissionTitle"
                                            id="returnSubmissionTitle"
                                            value={state?.returnSubmissionTitle}
                                            onChange={(e) => handleTitleChange('returnSubmissionTitle', e.target.value)}
                                            placeholder="Enter Return Submission Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Return Submission Left Content</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="returnSubmissionLeftContent"
                                            id="returnSubmissionLeftContent"
                                            value={state?.returnSubmissionLeftContent}
                                            onChange={(e) => handleTitleChange('returnSubmissionLeftContent', e.target.value)}
                                            placeholder="Enter Return Submission Left Content"
                                        />
                                    </div>
                                </div>


                            </>
                        )}


                        {state.selectedIndex === 6 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Exchange option Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeOptionTitle"
                                            id="exchangeOptionTitle"
                                            value={state?.exchangeOptionTitle}
                                            onChange={(e) => handleTitleChange('exchangeOptionTitle', e.target.value)}
                                            placeholder="Enter Exchange option Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Right Card Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeValueTitle"
                                            id="exchangeValueTitle"
                                            value={state?.exchangeValueTitle}
                                            onChange={(e) => handleTitleChange('exchangeValueTitle', e.target.value)}
                                            placeholder="Enter Right Card Title"
                                        />
                                    </div>
                                </div>


                            </>
                        )}

                        {state.selectedIndex === 7 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Exchange Review Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeReviewTitle"
                                            id="exchangeReviewTitle"
                                            value={state?.exchangeReviewTitle}
                                            onChange={(e) => handleTitleChange('exchangeReviewTitle', e.target.value)}
                                            placeholder="Enter Exchange Review Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Pay Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeReviewPaymentLabel"
                                            id="exchangeReviewPaymentLabel"
                                            value={state?.exchangeReviewPaymentLabel}
                                            onChange={(e) => handleTitleChange('exchangeReviewPaymentLabel', e.target.value)}
                                            placeholder="Enter Pay Button Label"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Item Value Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="itemValueLabel"
                                            id="itemValueLabel"
                                            value={state?.itemValueLabel}
                                            onChange={(e) => handleTitleChange('itemValueLabel', e.target.value)}
                                            placeholder="Enter Item Value Label"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Price Difference Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="priceDifferenceLabel"
                                            id="priceDifferenceLabel"
                                            value={state?.priceDifferenceLabel}
                                            onChange={(e) => handleTitleChange('priceDifferenceLabel', e.target.value)}
                                            placeholder="Enter Price Difference Label"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Total Due Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="totalDueLabel"
                                            id="totalDueLabel"
                                            value={state?.totalDueLabel}
                                            onChange={(e) => handleTitleChange('totalDueLabel', e.target.value)}
                                            placeholder="Enter Total Due Label"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Total Refund Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="totalRefundLabel"
                                            id="totalRefundLabel"
                                            value={state?.totalRefundLabel}
                                            onChange={(e) => handleTitleChange('totalRefundLabel', e.target.value)}
                                            placeholder="Enter Total Refund Label"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Old Product Card Tag</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="oldProductTag"
                                            id="oldProductTag"
                                            value={state?.oldProductTag}
                                            onChange={(e) => handleTitleChange('oldProductTag', e.target.value)}
                                            placeholder="Enter Old Product Card Tag"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">New Product Card Tag</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="newProductTag"
                                            id="newProductTag"
                                            value={state?.newProductTag}
                                            onChange={(e) => handleTitleChange('newProductTag', e.target.value)}
                                            placeholder="Enter New Product Card Tag"
                                        />
                                    </div>
                                </div>

                            </>
                        )}



                        {state.selectedIndex === 8 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">PayNow Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="payNowTitle"
                                            id="payNowTitle"
                                            value={state?.payNowTitle}
                                            onChange={(e) => handleTitleChange('payNowTitle', e.target.value)}
                                            placeholder="Enter PayNow Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">PayNow Left Content</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="payNowLeftContent"
                                            id="payNowLeftContent"
                                            value={state?.payNowLeftContent}
                                            onChange={(e) => handleTitleChange('payNowLeftContent', e.target.value)}
                                            placeholder="Enter PayNow Left Content"
                                        />
                                    </div>
                                </div>
                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Pay Now Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="payNowButtonLabel"
                                            id="payNowButtonLabel"
                                            value={state?.payNowButtonLabel}
                                            onChange={(e) => handleTitleChange('payNowButtonLabel', e.target.value)}
                                            placeholder="Enter Pay Now Button Label"
                                        />
                                    </div>
                                </div>

                            </>
                        )}


                        {state.selectedIndex === 9 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Exchange Submitted Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeSubmittedTitle"
                                            id="exchangeSubmittedTitle"
                                            value={state?.exchangeSubmittedTitle}
                                            onChange={(e) => handleTitleChange('exchangeSubmittedTitle', e.target.value)}
                                            placeholder="Enter Exchange Submitted Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Exchange Submitted Left Content</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="exchangeSubmittedLeftContent"
                                            id="exchangeSubmittedLeftContent"
                                            value={state?.exchangeSubmittedLeftContent}
                                            onChange={(e) => handleTitleChange('exchangeSubmittedLeftContent', e.target.value)}
                                            placeholder="Enter PayNow Left Content"
                                        />
                                    </div>
                                </div>


                            </>
                        )}

                        {state.selectedIndex === 10 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Image Upload Page Title</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="imageUploadTitle"
                                            id="imageUploadTitle"
                                            value={state?.imageUploadTitle}
                                            onChange={(e) => handleTitleChange('imageUploadTitle', e.target.value)}
                                            placeholder="Enter Image Upload Page Title"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Uploading Message</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="uploadingMessage"
                                            id="uploadingMessage"
                                            value={state?.uploadingMessage}
                                            onChange={(e) => handleTitleChange('uploadingMessage', e.target.value)}
                                            placeholder="Enter Uploading Message"
                                        />
                                    </div>
                                </div>


                            </>
                        )}


                        {state.selectedIndex === 11 && (
                            <>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Back Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="backButtonLabel"
                                            id="backButtonLabel"
                                            value={state?.backButtonLabel}
                                            onChange={(e) => handleTitleChange('backButtonLabel', e.target.value)}
                                            placeholder="Enter Back Button Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Continue Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="continueButtonLabel"
                                            id="continueButtonLabel"
                                            value={state?.continueButtonLabel}
                                            onChange={(e) => handleTitleChange('continueButtonLabel', e.target.value)}
                                            placeholder="Enter Continue Button Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Submit Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="sumbitButtonLabel"
                                            id="sumbitButtonLabel"
                                            value={state?.sumbitButtonLabel}
                                            onChange={(e) => handleTitleChange('sumbitButtonLabel', e.target.value)}
                                            placeholder="Enter Submit Button Label"
                                        />
                                    </div>
                                </div>

                                <div className="text-box-input">
                                    <label className="portal-Page-Title">Shop More Button Label</label>
                                    <div className="portal-title-input">
                                        <input
                                            type="text"
                                            name="shopMoreButtonLabel"
                                            id="shopMoreButtonLabel"
                                            value={state?.shopMoreButtonLabel}
                                            onChange={(e) => handleTitleChange('shopMoreButtonLabel', e.target.value)}
                                            placeholder="Enter Shop More Button Label"
                                        />
                                    </div>
                                </div>
                            </>
                        )}


                    </div>

                    <div className="reset-Div">
                        <button onClick={handleResetToDefault} 
                        className="reset-div-btn">Reset To Default</button></div>

                </div>
            </div>


            {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default ReturnPortalComponent;
