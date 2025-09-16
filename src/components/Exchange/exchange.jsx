import React, { useEffect, useState } from "react";
import { createExchange, getSingleExchange } from "./functionality";
import './exchange.css';
import SuccessPopup from "../../savepopup.jsx";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import ProductTitleAndSkuComponent from "../shared/productDetails/productSerach.jsx";

export const ExchangeComponent = () => {


    const data = {

        exchangeItemOutofStock: false,
        exchangeOptions: 'exchangeVariantsSameProduct',
        exchangePayMent: 'percentage',
        exchangePercentage: '40%',
        exchangnePrice: '100',
        showSuccessPopup: false,
        isLoading: false,
        productTitleAndSkuConfirm: false,
        exchangeCondition: [],
        validationPopup: false,
        selectProductsPopup: false


    }

    const [state, setState] = useState(data);

    console.log(state, "state")

    const navigate = useNavigate();

    useEffect(() => {
        getSingleExchange(setState)
        getRecurringPlanDetails(setState, navigate)

    }, []);


    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };
    const handleExchangeOutOfStock = (e) => {
        setState({
            ...state,
            exchangeItemOutofStock: !state.exchangeItemOutofStock,
        });
    };


    const handleExchangeOptionChange = (e) => {
        const newValue = e.target.value;

        setState((prev) => ({
            ...prev,
            exchangeOptions: newValue,
        }));
    };


    const handleExchangePayMentChange = (e) => {
        setState({
            ...state,
            exchangePayMent: e.target.value,
        });
    };

    const toggleProductTitleAndSku = (toggleProductTitleAndSku) => {

        if (toggleProductTitleAndSku) {
            const updatedProductTitleAndSku = toggleProductTitleAndSku.map(item => ({
                ...item,
                type: "selectedProducts",
                id: item.id,
                title: item.title

            }));

            console.log("updatedProductTitleAndSku", updatedProductTitleAndSku);

            setState((prevState) => ({
                ...prevState,
                exchangeCondition: updatedProductTitleAndSku,
                productTitleAndSkuConfirm: false
            }));
        } else {
            setState((prevState) => ({
                ...prevState,
                productTitleAndSkuConfirm: false
            }));
        }
    };


    const handleSaveChange = async () => {



        if (state?.exchangeOptions === 'exchangeSelectedProducts') {

            if (state?.exchangeCondition?.length === 0) {
                setState(prevState => ({
                    ...prevState,
                    validationPopup: true,
                }));
                return;
            }
        }
        const cleanedExchangeCondition = state?.exchangeCondition.map(({ __typename, ...rest }) => rest);

        const input = {
            exchangeOptions: state?.exchangeOptions || '',
            exchangePayMent: state?.exchangePayMent || '',
            exchangeItemOutofStock: state?.exchangeItemOutofStock || false,
            exchangePercentage: state?.exchangePercentage || '',
            exchangnePrice: state?.exchangnePrice || '',
            exchangeCondition: cleanedExchangeCondition || []

        }

        console.log("exchange", input)
        createExchange(input, setState)
        setState((prev) => ({
            ...prev,
            showSuccessPopup: true
        }));

    };




    return (
        <div className="ri-retrun-portal-page">
            <h2 className="header-subtitle-all">Exchange</h2>

            <div className="ri-portal-save-button" >
                <button onClick={handleSaveChange} className="portal-save">Save</button>
            </div>
            {state?.showSuccessPopup && (
                <SuccessPopup onClose={handleClosePopup} />
            )}
            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please fill in all fields</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}
            <div className="ri-exchange-title-and-content">
                <div className="ri-retrun-portal-title">
                    <h1>Exchanges</h1>
                </div>
                <div className="ri-portal-content" >
                    <p>Encourage and configure exchanges</p>
                </div>
            </div>
            <div className="ri-apps-portal-margin">
                <div className="ri-app-items-width100">
                    <div className="ri-ex-options-title">Exchange options for customer</div>
                    <div className="exchange-flex">

                        <label className='exchange-type-label exchange-radio-button'>
                            <input
                                className='exchange-type-input'
                                type="radio"
                                name="exchangeOption"
                                value="exchangeVariantsSameProduct"
                                checked={state?.exchangeOptions === 'exchangeVariantsSameProduct'}
                                onChange={(e) => handleExchangeOptionChange(e)}
                            />
                            <div className="ri-exchange-option">Allow exchange only to variants of the same product</div>

                        </label>
                        <label className='exchange-type-label exchange-radio-button'>
                            <input
                                className='exchange-type-input'
                                type="radio"
                                name="exchangeOption"
                                value="exchangeAllProducts"
                                checked={state?.exchangeOptions === 'exchangeAllProducts'}
                                onChange={(e) => handleExchangeOptionChange(e)}

                            />
                            <div className="ri-exchange-option">Allow exchange for all products</div>

                        </label>
                        <label className='exchange-type-label exchange-radio-button'>
                            <input
                                className='exchange-type-input'
                                type="radio"
                                name="exchangeOption"
                                value="exchangeSelectedProducts"
                                checked={state?.exchangeOptions === 'exchangeSelectedProducts'}
                                onChange={(e) => handleExchangeOptionChange(e)}
                            />
                            <div className="ri-exchange-option">Allow exchange from selected products</div>
                            <div onClick={() => setState((prev) => ({ ...prev, productTitleAndSkuConfirm: true }))} className="config-products">Configure Products</div>

                        </label>



                        {/* <label className='exchange-label-table'>
                            <input className='exchange-chekbox-table'
                                type='checkbox'
                                checked={state?.exchangeItemOutofStock}
                                onChange={handleExchangeOutOfStock}

                            />
                            <div className="exchange-collection-text">Allow exchange only to variants of the same product</div>

                        </label> */}
                    </div>
                </div>

                <div className="ri-app-payment-width100">
                    <div className="ri-ex-options-title">Exchange payment</div>
                    <div className="exchange-flex">
                        <label className='exchange-type-label exchange-radio-button'>
                            <input
                                className='exchange-type-input'
                                type="radio"
                                name="ExchangePayMent"
                                value="price"
                                checked={state?.exchangePayMent === 'price'}
                                onChange={(e) => handleExchangePayMentChange(e)}

                            />
                            <div className="ri-payment-exchange-flex">
                                <div className="ri-exchange-option">Collect the price difference if it exceeds this flat amount by more than a certain value.</div>
                                <input
                                    className="ri-exchangePercentage"
                                    type="text"
                                    name="exchangnePrice"
                                    value={state?.exchangnePrice}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^\d*\.?\d*$/.test(value)) { // Allow only positive numbers and decimals
                                            setState((prev) => ({ ...prev, exchangnePrice: value }));
                                        }
                                    }}
                                    placeholder="price"
                                />

                            </div>
                        </label>
                        <label className='exchange-type-label exchange-radio-button'>
                            <input
                                className='exchange-type-input'
                                type="radio"
                                name="ExchangePayMent"
                                value="percentage"
                                checked={state?.exchangePayMent === 'percentage'}
                                onChange={(e) => handleExchangePayMentChange(e)}
                            />
                            <div className="ri-payment-exchange-flex">
                                <div className="ri-exchange-option">Collect the price difference if it exceeds the original item cost by more than a certain percentage.  </div>
                                <input
                                    className="ri-exchangePercentage"
                                    type="text"
                                    name="exchangePercentage"
                                    value={state?.exchangePercentage}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^\d*\.?\d*$/.test(value)) {
                                            const numericValue = parseFloat(value);
                                            if (value === "" || (numericValue <= 100)) {
                                                setState((prev) => ({ ...prev, exchangePercentage: value }));
                                            }
                                        }
                                    }}
                                    placeholder="5%"
                                />


                            </div>

                        </label>
                    </div>
                </div>
            </div>


            {state?.exchangeOptions === 'exchangeSelectedProducts' && state?.productTitleAndSkuConfirm && (
                <ProductTitleAndSkuComponent
                    isOpen={state?.productTitleAndSkuConfirm}
                    title={'Search  products'}
                    actionBtn={'Confirm'}
                    onClose={(e) => toggleProductTitleAndSku(e)}
                    selectedProducts={state?.exchangeCondition}

                />
            )}

            {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default ExchangeComponent;
