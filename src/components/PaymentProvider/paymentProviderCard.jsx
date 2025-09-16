import React, { useEffect, useRef, useState } from 'react';
import style from "./payment.module.scss"

import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';
import { createPaymentProvider, getSinglePaymentProvider, updatePaymentProviderStatus } from './functionality.js';
import { Icon } from 'shell-mfe-package';

const PaymentProviderCard = ({ title, provider, status, getAllPayment }) => {

    const data = {
        isPopupOpen: false,
        clientId: '',
        shipmentData: [],
        isLoading: false,
        apiKey: '',
        clientName: '',
        key: "",
        secert: "",
        showDropdown: false,
        keyError: "",
        secertError: ""
    };

    const [state, setState] = useState(data);
    const dropdownRef = useRef(null);
    console.log("key:", state?.key);
    console.log("Secret:", state?.secert);
    console.log("Status:", status);

    const handleConnect = () => {
        setState((prev) => ({
            ...prev,
            isPopupOpen: true
        }));
    };

    useEffect(() => {
        getSinglePaymentProvider(setState)
    }, []);

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            isPopupOpen: false,
        }));
    };

    const handleSave = () => {
        if (!state.key || !state.secert) {
            setState((prev) => ({
                ...prev,
                keyError: !state.key ? "Key is required." : "",
                secertError: !state.secert ? "Secret is required." : "",
            }));
            return;
        }

        const input = {
            key: state.key,
            secert: state.secert,
            status: true,
            provider: provider,
            title: title,
        };

        createPaymentProvider(input, setState, getAllPayment);


    };

    const handleDisconnect = () => {
        updatePaymentProviderStatus(false, setState, getAllPayment);
        setState((prev) => ({
            ...prev,
            key: '',
            secert: '',
        }));
    };

    const handleChange = (key, value) => {
        setState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const toggleDropdown = (e) => {
        console.log("toggleDropdown",e)
        e.stopPropagation();
        setState((prev) => ({
            ...prev,
            showDropdown: !prev.showDropdown,
        }));
    };


    useEffect(() => {
        const handleClickOutside = (e) => {
          if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setState((prev) => ({ ...prev, showDropdown: false }));
          }
        };
    
        document.addEventListener('click', handleClickOutside);
    
        return () => {
          document.removeEventListener('click', handleClickOutside);
        };
      }, []);

    const handleEdit = () => {
        setState((prev) => ({
            ...prev,
            isPopupOpen: true,
            showDropdown: false
        }));
    };

    const handleRemove = () => {
        handleDisconnect();
        setState((prev) => ({
            ...prev,
            showDropdown: false
        }));
    };

    return (
        <div className={style.integrationCard}>
            <div className={style.cardContent}>
                <div className={style.cardDetails}>
                    <div className={style.flexBtn}>
                        <h3 className={style.cardTitle}>{title}</h3>
                        <div ref={dropdownRef} onClick={(e) => toggleDropdown(e)} className={style.dropdownContainer}>
                            <Icon type={"moreverticon"}
                             className={style.threeDotsIcon} />
                            {state.showDropdown && (
                                <div className={style.dropdownMenu}>
                                    <button className={style.dropdownItem} onClick={handleEdit}>Edit</button>
                                    <button className={style.dropdownItem} onClick={handleRemove}>Remove</button>
                                </div>
                            )}
                        </div>
                    </div>
                    {/* <p className={style.cardDescription}>{provider}</p> */}
                </div>
            </div>
            <div className={style.logo}>
                <img src={require('../../assets/images/razorpayIcon.png')} alt="razorpay" />

            </div>

            {/* {status ? (
                <div className={style.cardStatus}>
                    <span className={style.statusBadge}>✓ Connected</span>
                </div>
            ) : (
                <div className={style.cardStatus}>
                    <span className={style.statusBadgeDisconnected}>✕ Disconnected</span>
                </div>
            )} */}

            <div className={style.integerateButton}>
                <button
                    className={state?.key && state?.secert && status === true ? '' : style.disable}
                    disabled={!(state?.key && state?.secert && status === true)}
                >
                    Integrate
                </button>
            </div>



            {state.isPopupOpen && (
                <div className={style.popupOverlay}>
                    <div className={style.popupContainer}>
                        <h2 className={style.popupTitle}>Connect Provider</h2>

                        <input
                            type="text"
                            className={style.popupInput}
                            value={state?.secert || ""}
                            onChange={(e) => handleChange("secert", e.target.value)}
                            placeholder="Enter Secret"
                        />
                        {state.keyError && <span className={style.errorText}>{state.keyError}</span>}

                        <input
                            type="text"
                            className={style.popupInput}
                            value={state?.key || ""}
                            onChange={(e) => handleChange("key", e.target.value)}
                            placeholder="Enter Key"
                        />
                        {state.secertError && <span className={style.errorText}>{state.secertError}</span>}

                        <div className={style.buttonContainer}>
                            <button className={style.cancelButton} onClick={handleClosePopup}>Cancel</button>
                            <button className={style.saveButton} onClick={handleSave}>Save</button>
                        </div>
                    </div>
                </div>
            )}

            {state?.isLoading && <LoadingIcon />}
        </div>
    );
};

export default PaymentProviderCard;
