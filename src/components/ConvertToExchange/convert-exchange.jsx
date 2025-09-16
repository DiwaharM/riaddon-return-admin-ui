import React, { useEffect, useState } from "react";
import styles from "./exchange.module.scss"; // Import the CSS module
import { createSelectedPriceConvertReturnToExchange, getProductDataUsingProductIdsAdmin, getSingleExchange, updateExchangeItems, updateExchangeItemsReturnToExchange } from "./functionality";
import ExchangeAllProduct from "../shared/ExchangeAllProducts/exchnageAllProducts.jsx";
import SelectedProduct from "../shared/ExchangeSelectedProducts/selectedProductsExchange.jsx";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

const ExchangeToConvert = ({ id, data, onClose, getAllNotes, getSingleOrder }) => {


    const initialState = {
        exchangeOptions: '',
        productData: null,
        exchangeSelectedProducts: [],
        selectedProductPopup: true,
        selectedAllProductPopup: true,
        selectedSize: '',
        selectedVariantId: '',
        selectedVariantprice: '',
        exchangeCondition: [],
        isLoading: false


    };


    const [state, setState] = useState(initialState);

    console.log("state", state)
    const variants = state?.productData?.flatMap(option => option.variant) || [];
    const selectedProductIds = data?.selectedItems?.map(product => product.productId) || [];
    const matchingProducts = data?.items?.filter(item => selectedProductIds.includes(item.productId)) || [];
    const productId = matchingProducts?.map(product => product.productId);

    // matchingProducts.forEach(product => {
    //     const productId = product.productId;
    // });

    // const exchangeSelectedProducts = state?.exchangeSelectedProducts
    //     ? state.exchangeSelectedProducts
    //     : [];
    // const exchangeSelectedProductsVariants = exchangeSelectedProducts.flatMap(option => option.variant || []);


    useEffect(() => {
        getSingleExchange(setState)
        getProductDataUsingProductIdsAdmin(id, setState)

    }, [id])

    // const handleSeledtedProducts = (selectedProduct) => {
    //     setState((prev) => ({
    //         ...prev,
    //         selectedProductPopup: false,
    //         exchangeSelectedProducts: selectedProduct
    //     }));

    // }

    // const handleAllProducts = (selectedProduct) => {
    //     setState((prev) => ({
    //         ...prev,
    //         selectedAllProductPopup: false,
    //         exchangeSelectedProducts: selectedProduct
    //     }));

    // }
    const handleSizeSelection = (sizeOption) => {
        setState(prevState => ({
            ...prevState,
            selectedSize: sizeOption.title,
            selectedVariantId: sizeOption.id,
            selectedVariantprice: sizeOption.price

        }));
    };


    // const handleOpenExchangeAllProducts = () => {
    //     setState(prevState => ({
    //         ...prevState,
    //         selectedAllProductPopup: true,
    //         exchangeSelectedProducts: [],
    //         selectedSize: ''


    //     }));
    // };


    // const handleOpenExchangeSelectedProducts = () => {
    //     setState(prevState => ({
    //         ...prevState,
    //         selectedProductPopup: true,
    //         exchangeSelectedProducts: [],
    //         selectedSize: ''


    //     }));
    // };
    const getSizeOptions = () => {
        if (state?.exchangeOptions === 'exchangeVariantsSameProduct') {
            const variants = state?.productData?.flatMap(option => option.variant) || [];
            const variantDetails = variants.map(variant => ({
                title: variant.variantTitle,
                id: variant.variantId,
                price: variant.price
            }));
            return variantDetails;
        }
        //  else if (state?.exchangeOptions === 'exchangeSelectedProducts') {

        //     const exchangeSelectedProducts = state?.exchangeSelectedProducts
        //         ? state.exchangeSelectedProducts
        //         : [];

        //     const variants = exchangeSelectedProducts.flatMap(option => option.variant || []);
        //     const variantDetails = variants.map(variant => ({
        //         title: variant.variantTitle,
        //         id: variant.variantId,
        //         price: variant.price

        //     }));
        //     return variantDetails;
        // } else if (state?.exchangeOptions === 'exchangeAllProducts') {

        //     const exchangeSelectedProducts = state?.exchangeSelectedProducts
        //         ? state.exchangeSelectedProducts
        //         : [];

        //     const variants = exchangeSelectedProducts.flatMap(option => option.variant || []);
        //     const variantDetails = variants.map(variant => ({
        //         title: variant.variantTitle,
        //         id: variant.variantId,
        //         price: variant.price

        //     }));
        //     return variantDetails;

        // }
        // return [];
    };

    const sizeOptions = getSizeOptions() || [];
    const sizeButtons = sizeOptions.map((sizeOption, index) => (
        <button
            key={index}
            className={`ri-size-button ${state?.selectedSize === sizeOption.title ? 'selected' : ''}`}
            onClick={() => handleSizeSelection(sizeOption)}
        >
            {sizeOption.title}
        </button>
    ));

    const handleContinueExchange = () => {

        if (state?.exchangeOptions === 'exchangeVariantsSameProduct') {
            const [itemId] = data?.selectedItems.map(da => da._id)
            const [selectedItemPrice] = data?.selectedItems.map(da => da.price)
            const [input] = state?.productData?.map(product => ({
                productId: product?.productId,
                image: product?.image,
                productTitle: product?.productTitle,
                variantId: state?.selectedVariantId,
                variantTitle: state?.selectedSize,
                quantity: 1,
                price: state?.selectedVariantprice,
                itemId: itemId,
                // returnType: 'exchange'

            }));
            console.log("exchangeVariantsSameProduct", input)
            const itemValue = +selectedItemPrice
            const priceDifference = +input?.price

            updateExchangeItemsReturnToExchange(id, 'exchange', input, setState, getSingleOrder, getAllNotes,onClose)
            createSelectedPriceConvertReturnToExchange(id, itemValue, priceDifference, setState)

            // onClose(false)



        }
        // if (state?.exchangeOptions === 'exchangeAllProducts') {
        //     const [itemId] = data?.selectedItems.map(da => da._id)
        //     const [selectedItemPrice] = data?.selectedItems.map(da => da.price)

        //     const [input] = state.exchangeSelectedProducts?.map(product => ({
        //         productId: product?.productId,
        //         image: product?.image,
        //         productTitle: product?.productTitle,
        //         variantId: state?.selectedVariantId,
        //         variantTitle: state?.selectedSize,
        //         quantity: 1,
        //         price: state?.selectedVariantprice,
        //         itemId: itemId,
        //         // returnType: 'exchange'
        //     }));

        //     console.log("exchangeAllProducts", input)

        //     const itemValue = +selectedItemPrice
        //     const priceDifference = +input?.price

        //     updateExchangeItemsReturnToExchange(id, 'exchange', input, setState, getSingleOrder, getAllNotes, onClose)
        //     createSelectedPriceConvertReturnToExchange(id, itemValue, priceDifference, setState, onClose)



        // } else if (state?.exchangeOptions === 'exchangeSelectedProducts') {
        //     const [itemId] = data?.selectedItems.map(da => da._id)
        //     const [selectedItemPrice] = data?.selectedItems.map(da => da.price)



        //     const [input] = state?.exchangeSelectedProducts?.map(product => ({
        //         productId: product?.productId,
        //         image: product?.image,
        //         productTitle: product?.productTitle,
        //         variantId: state?.selectedVariantId,
        //         variantTitle: state?.selectedSize,
        //         quantity: 1,
        //         price: state?.selectedVariantprice,
        //         itemId: itemId,
        //         // returnType: 'exchange'
        //     }));
        //     const itemValue = +selectedItemPrice
        //     const priceDifference = +input?.price

        //     console.log("exchangeSelectedProducts", input)

        //     updateExchangeItemsReturnToExchange(id, 'exchange', input, setState, getSingleOrder, getAllNotes)
        //     createSelectedPriceConvertReturnToExchange(id, itemValue, priceDifference, setState)

        //     onClose(false)


        // } else if (state?.exchangeOptions === 'exchangeVariantsSameProduct') {

        //     const [itemId] = data?.selectedItems.map(da => da._id)
        //     const [selectedItemPrice] = data?.selectedItems.map(da => da.price)

        //     const [input] = state?.productData?.map(product => ({
        //         productId: product?.productId,
        //         image: product?.image,
        //         productTitle: product?.productTitle,
        //         variantId: state?.selectedVariantId,
        //         variantTitle: state?.selectedSize,
        //         quantity: 1,
        //         price: state?.selectedVariantprice,
        //         itemId: itemId,
        //         // returnType: 'exchange'

        //     }));
        //     console.log("exchangeVariantsSameProduct", input)
        //     const itemValue = +selectedItemPrice
        //     const priceDifference = +input?.price

        //     updateExchangeItemsReturnToExchange(id, 'exchange', input, setState, getSingleOrder, getAllNotes)
        //     createSelectedPriceConvertReturnToExchange(id, itemValue, priceDifference, setState)

        //     onClose(false)



        // }
    }


    return (
        <div className={styles.overlay}>

            <div className={styles.popup}>
                <button className={styles.closeButton} onClick={() => onClose()}>
                    &times;
                </button>
                <div className={styles.popupSroll}>


                    <div className={styles.header}>
                        <h2>Convert into an exchange request</h2>

                    </div>

                    {state?.exchangeOptions === 'exchangeVariantsSameProduct' &&
                        <div className={styles.content}>
                            <div className={styles.productSection}>
                                {data?.selectedItems && data?.selectedItems?.map(item => (
                                    <div className={styles.productCard}>
                                        <span className={styles.newBadge}>OLD</span>
                                        <img
                                            src={item?.image}
                                            alt="New Product"
                                            className={styles.productImage}
                                        />
                                        <p>{item?.productTitle}</p>
                                        <p>₹{item?.price}</p>
                                        <p>{item?.variantTitle}</p>
                                    </div>
                                ))}

                                {state?.productData && state?.productData?.map(item => (
                                    productId.includes(item?.productId) && (
                                        <div className={styles.productCard}>
                                            <span className={styles.oldBadge}>NEW</span>
                                            <img
                                                src={item?.image}
                                                alt="New Product"
                                                className={styles.productImage}
                                            />
                                            <p>{item?.productTitle}</p>
                                            {state?.selectedSize &&
                                                variants.map((variant, variantIndex) => (
                                                    variant?.variantTitle === state?.selectedSize && (
                                                        <div key={`variant-${variantIndex}`}>
                                                            <p>₹{variant.price}</p>
                                                            <p>{state?.selectedSize}</p>
                                                        </div>
                                                    )
                                                ))}
                                        </div>
                                    )
                                ))}
                            </div>

                            <div className={styles.exchangeSection}>
                                <p>
                                    <strong>Exchange with other variants</strong>
                                </p>
                                <div className={styles.sizeOptions}>
                                    <>
                                        {data?.items?.map((item, index) => (
                                            <>
                                                {item?.productId === productId &&
                                                    <div key={index}>
                                                        {item?.productTitle}
                                                    </div>}
                                            </>
                                        ))}
                                        <div className="ri-size-buttons">
                                            {sizeButtons}
                                        </div>
                                    </>


                                </div>
                            </div>

                            {state?.selectedSize &&
                                // <div className={styles.footer}>
                                //     <button className={styles.cancelButton} onClick={onClose}>
                                //         Cancel
                                //     </button>
                                //     <button
                                //         onClick={handleContinueExchange}
                                //         className={styles.confirmButton}
                                //     >Convert to exchange request</button>
                                // </div>

                                <div className={styles.fixedButtonWrapper}>
                                    <div className={styles.buttonContainer}>
                                        <button onClick={() => onClose()}
                                            className={styles.buttonsConvertToExchange}>
                                            Close
                                        </button>
                                        <button

                                            onClick={handleContinueExchange}
                                            className={styles.buttonsConvertToExchange}
                                        >
                                            Convert to exchange request
                                        </button>
                                    </div>
                                </div>
                            }
                        </div>}





                    {/* {state?.exchangeOptions === 'exchangeAllProducts' && (

                        <div className={styles.content}>
                            <div className={styles.productSection}>
                                {data?.selectedItems?.map((item, index) => (
                                    <div className={styles.productCard} key={`selectedItem-${index}`}>
                                        <span className={styles.newBadge}>OLD</span>
                                        <img
                                            src={item?.image}
                                            alt="New Product"
                                            className={styles.productImage}
                                        />
                                        <p>{item?.productTitle}</p>
                                        <p>₹{item?.price}</p>
                                        <p>{item?.variantTitle}</p>
                                    </div>
                                ))}

                                {state?.exchangeSelectedProducts?.map((item, index) => (
                                    <div className={styles.productCard} key={`exchangeSelected-${index}`}>
                                        <span className={styles.oldBadge}>NEW</span>
                                        <img
                                            src={item?.image}
                                            alt="Old Product"
                                            className={styles.productImage}
                                        />
                                        <p>{item?.productTitle}</p>
                                        {state?.selectedSize &&
                                            exchangeSelectedProductsVariants.map((variant, variantIndex) => (
                                                variant?.variantTitle === state?.selectedSize && (
                                                    <div key={`variant-${variantIndex}`}>
                                                        <p>₹{variant.price}</p>
                                                        <p>{state?.selectedSize}</p>
                                                    </div>
                                                )
                                            ))}
                                    </div>
                                ))}
                            </div>
                            {state?.exchangeSelectedProducts?.length > 0 &&
                                <div className={styles.exchangeSection}>
                                    <p>
                                        <strong>Exchange with other variants</strong>
                                    </p>
                                    <div className={styles.sizeOptions}>
                                        {data?.items?.map((item, index) => (
                                            item?.productId === productId && (
                                                <div key={`item-${index}`}>
                                                    {item?.productTitle}
                                                </div>
                                            )
                                        ))}
                                        <div className="ri-size-buttons">
                                            {sizeButtons}
                                        </div>
                                    </div>
                                </div>}

                            {state?.selectedSize &&
                                // <div className={styles.footer}>
                                //     <button className={styles.cancelButton} onClick={onClose}>
                                //         Cancel
                                //     </button>
                                //     <button
                                //         onClick={handleContinueExchange}
                                //         className={styles.confirmButton}
                                //     >Convert to exchange request</button>
                                // </div>

                                <div className={styles.fixedButtonWrapper}>
                                    <div className={styles.buttonContainer}>
                                        <button onClick={() => handleOpenExchangeAllProducts()}
                                            className={styles.buttonsConvertToExchange}>
                                            Cancel
                                        </button>
                                        <button

                                            onClick={handleContinueExchange}
                                            className={styles.buttonsConvertToExchange}
                                        >
                                            Convert to exchange request
                                        </button>
                                    </div>
                                </div>

                            }
                        </div>


                    )}

                    {state?.selectedAllProductPopup &&
                     state?.exchangeOptions === 'exchangeAllProducts' &&
                        <ExchangeAllProduct
                            onClose={(e) => handleAllProducts(e)}

                        />
                    }

                    {state?.exchangeOptions === 'exchangeSelectedProducts' && (
                        <div className={styles.content}>
                            <div className={styles.productSection}>
                                {data?.selectedItems?.map((item, index) => (
                                    <div className={styles.productCard} key={`selectedItem-${index}`}>
                                        <span className={styles.newBadge}>OLD</span>
                                        <img
                                            src={item?.image}
                                            alt="New Product"
                                            className={styles.productImage}
                                        />
                                        <p>{item?.productTitle}</p>
                                        <p>₹{item?.price}</p>
                                        <p>{item?.variantTitle}</p>
                                    </div>
                                ))}

                                {state?.exchangeSelectedProducts?.map((item, index) => (
                                    <div className={styles.productCard} key={`exchangeSelected-${index}`}>
                                        <span className={styles.oldBadge}>NEW</span>
                                        <img
                                            src={item?.image}
                                            alt="Old Product"
                                            className={styles.productImage}
                                        />
                                        <p>{item?.productTitle}</p>
                                        {state?.selectedSize &&
                                            exchangeSelectedProductsVariants.map((variant, variantIndex) => (
                                                variant?.variantTitle === state?.selectedSize && (
                                                    <div key={`variant-${variantIndex}`}>
                                                        <p>₹{variant.price}</p>
                                                        <p>{state?.selectedSize}</p>
                                                    </div>
                                                )
                                            ))}
                                    </div>
                                ))}
                            </div>
                            {state?.exchangeSelectedProducts?.length > 0 &&
                                <div className={styles.exchangeSection}>
                                    <p>
                                        <strong>Exchange with other variants</strong>
                                    </p>
                                    <div className={styles.sizeOptions}>
                                        {data?.items?.map((item, index) => (
                                            item?.productId === productId && (
                                                <div key={`item-${index}`}>
                                                    {item?.productTitle}
                                                </div>
                                            )
                                        ))}
                                        <div className="ri-size-buttons">
                                            {sizeButtons}
                                        </div>
                                    </div>
                                </div>}

                            {state?.selectedSize &&
                                // <div className={styles.footer}>
                                //     <button className={styles.cancelButton} onClick={onClose}>
                                //         Cancel
                                //     </button>
                                //     <button
                                //         onClick={handleContinueExchange}
                                //         className={styles.confirmButton}
                                //     >Convert to exchange request</button>
                                // </div>




                                <div className={styles.fixedButtonWrapper}>
                                    <div className={styles.buttonContainer}>
                                        <button onClick={() => handleOpenExchangeSelectedProducts()}
                                            className={styles.buttonsConvertToExchange}>
                                            Cancel
                                        </button>
                                        <button

                                            onClick={handleContinueExchange}
                                            className={styles.buttonsConvertToExchange}
                                        >
                                            Convert to exchange request
                                        </button>
                                    </div>
                                </div>


                            }
                        </div>
                    )}

                    {state?.selectedProductPopup &&
                     state?.exchangeOptions === 'exchangeSelectedProducts' &&
                        <SelectedProduct
                            onClose={(e) => handleSeledtedProducts(e)}
                            selectedProducts={state?.exchangeCondition}

                        />
                    } */}





                </div>
            </div>
            {state?.isLoading && <LoadingIcon />}

        </div>
    );
};

export default ExchangeToConvert;
