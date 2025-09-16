import React, { useEffect, useRef, useState } from "react";
import styles from "./product.module.scss";
import { useLocation } from "react-router-dom";
import { addDataToSearch, getAllProductDataUsingProductTitle } from "../../ConvertToExchange/functionality";
import NoDataFoundV1 from "../no-data-found/noDataFound.componentv1.jsx";

const SelectedProduct = ({ onClose, selectedProducts }) => {

    const data = {
        productDetails: [],
        searchText: '',
        product: ''
    };

    const [state, setState] = useState(data);
    const [selectedProductId, setSelectedProductId] = useState(null);

    const { search } = useLocation();
    const searchInputRef = useRef(null);
    const urlSearchParams = new URLSearchParams(search);
    const params = Object.fromEntries(urlSearchParams.entries());
    const searchText = params?.searchText || "";

    const handleSearchKeyDown = (e) => {
        if (e.key === 'Enter') {
            const searchText = searchInputRef.current.value.trim();
            setState((prev) => ({
                ...prev,
                searchText: searchText
            }));
            const productTitle = searchText;
            addDataToSearch(productTitle, setState);
            getAllProductDataUsingProductTitle(productTitle, setState);
        }
    };




    const matchedProducts = state?.productDetails.filter(product =>
        selectedProducts.some(selected => selected.id === product.productId)
    );


    const handleSelectedProduts = (productId) => {

        const currentSelectedProduct = state?.productDetails.filter(product =>
            (productId === product.productId)
        );
        setState((prev) => ({
            ...prev,
            product: currentSelectedProduct
        }));
    }

    const handleClose = () => {
        // onClose(false);
        setState((prev) => ({
            ...prev,
            productDetails: [],
            product: ''
        }));
    };

    const handleConfirm = () => {
        onClose(state?.product);
    };
    return (
        <div className={styles.container}>
            <input
                ref={searchInputRef}
                defaultValue={searchText}
                placeholder="Search by Product Title"
                onKeyDown={handleSearchKeyDown}
                className={styles.searchBar}
            />

            {/* {matchedProducts?.length > 0 &&
                <>
                    <div className={styles.productsContainer}>
                        {matchedProducts.map((product) => (
                            <div key={product.productId}
                                className={styles.productCard} onClick={() => handleSelectedProduts(product?.productId)}>
                                <input
                                    type="radio"
                                    name="selectedProduct"
                                    className={styles.radio}
                                />
                                <img
                                    src={product.image}
                                    alt={product.productTitle}
                                    className={styles.image}
                                />
                                <div className={styles.productTitle}>{product.productTitle}</div>
                            </div>
                        ))}

                    </div>



                    <div className={styles.buttonContainer}>
                        <button onClick={handleClose} className={styles.button}>
                            Cancel
                        </button>
                        <button
                            disabled={!state?.product}
                            onClick={handleConfirm}
                            className={`${styles.button} ${!state?.product ? styles.disabled : ''}`}
                        >
                            Confirm
                        </button>

                    </div>
                </>

            } */}

            {(matchedProducts?.length > 0 || state?.searchText) && (
                <>
                    {matchedProducts?.length > 0 ? (
                        <div className={styles.productsContainer}>
                            {state.productDetails.map((product) => (
                                <div
                                    key={product.productId}
                                    className={styles.productCard}
                                    onClick={() => {
                                        setSelectedProductId(product.productId);
                                        handleSelectedProduts(product?.productId);
                                      }}
                                >
                                    <input
                                        type="radio"
                                        name="selectedProduct"
                                        className={styles.radio}
                                        checked={selectedProductId === product?.productId}
                                        // onClick={() => handleSelectedProduts(product?.productId)}
                                    />
                                    <img
                                        src={product.image}
                                        alt={product.productTitle}
                                        className={styles.image}
                                    />
                                    <div className={styles.productTitle}>{product.productTitle}</div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>
                            <NoDataFoundV1 />
                        </div>
                    )}


                    {(matchedProducts?.length > 0) &&
                        // <div className={styles.buttonContainer}>
                        //     <button onClick={handleClose} className={styles.button}>
                        //         Cancel
                        //     </button>
                        //     <button
                        //         disabled={!state?.product}
                        //         onClick={handleConfirm}
                        //         className={`${styles.button} ${!state?.product ? styles.disabled : ''}`}
                        //     >
                        //         Confirm
                        //     </button>
                        // </div>

                        <div className={styles.fixedButtonWrapper}>
                            <div className={styles.buttonContainer}>
                                <button onClick={handleClose} className={styles.button}>
                                    Cancel
                                </button>
                                <button
                                    disabled={!state?.product}
                                    onClick={handleConfirm}
                                    className={`${styles.button} ${!state?.product ? styles.disabled : ''}`}
                                >
                                    Confirm
                                </button>
                            </div>
                        </div>
                        }
                </>
            )}
        </div>
    );
};

export default SelectedProduct;
