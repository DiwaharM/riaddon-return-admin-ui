import React, { useEffect, useState } from "react";
import styles from "./exchange.module.scss"
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { createExchangeOrder } from "./functionality.js";
import ConfirmPopup from "../shared/confirm-popup.jsx";

const CreateExchangePopup = ({ id, data, onClose, getAllNotes, getSingleOrder }) => {



    const [state, setState] = useState({ isLoading: false, showSuccessPopup: false, });

    console.log("state", state)

    useEffect(() => {
    }, [])

    const handleContinueCreateExchange = () => {
        createExchangeOrder(id, setState, getSingleOrder, onClose, getAllNotes)

    };
    const handleClosePopup = () => {
        setState(prevState => ({
            ...prevState,
            showSuccessPopup: false,

        }));
        onClose()

    };
    return (
        <>
            {state?.showSuccessPopup ? (
                <ConfirmPopup
                    onClose={handleClosePopup}
                    message="Successfully updated"
                />
            ) : (
                <div className={styles.overlay}>
                    <div className={styles.popupConformation}>
                        <div className={styles.header}>
                            <h2>Release Fulfillment Hold
                            </h2>
                            <button
                                className={styles.closeButtonCreateExchange}
                                onClick={onClose}
                            >
                                &times;
                            </button>
                        </div>
                        <div>
                            Releasing the fulfillment hold will close the request.
                            Proceed with releasing it for the exchange product?
                        </div>
                        <div className={styles.footer}>
                            <button
                                onClick={handleContinueCreateExchange}
                                className={styles.confirmButtonNotes}
                            >
                                Proceed
                            </button>
                        </div>
                    </div>
                    {state?.isLoading && <LoadingIcon />}
                </div>
            )}
        </>
    );
    
};

export default CreateExchangePopup;
