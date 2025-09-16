import React, { useEffect, useState } from 'react';
import style from "./shipment.module.scss"

import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';
import { createShipmentProvider, getSingleShipmentProvider, updateShipmentProviderStatus } from './functionality.js';

const ShimentCard = ({ logo, title, name, status, getAllShipment, id }) => {

    const data = {

        isPopupOpen: false,
        clientId: '',
        shipmentData: [],
        isLoading: false,
        apiKey: '',
        clientName: '',
        clientNameError: "",
        apiKeyError: "",



    }

    const [state, setState] = useState(data);


    console.log("state", state)



    const handleConnect = () => {

        setState((prev) => ({
            ...prev,
            isPopupOpen: true
        }));
    };

    useEffect(() => {

    }, []);

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            isPopupOpen: false,
        }));
    };

    const handleSave = () => {
        if (!state.clientName || !state.apiKey) {
            setState((prev) => ({
                ...prev,
                clientNameError: !state.clientName ? "Client name is required." : "",
                apiKeyError: !state.apiKey ? "API key is required." : "",
            }));
            return;
        }

        const input = {
            apiKey: state.apiKey,
            clientName: state.clientName,
            status: true,
            name: name,
            title: title,
            logo: logo,
        };

        createShipmentProvider(input, setState, getAllShipment);

        setState((prev) => ({
            ...prev,
            isPopupOpen: false,
            clientNameError: "",
            apiKeyError: "",
        }));
    };



    const handleDisconnect = () => {

        updateShipmentProviderStatus(false, setState, getAllShipment)
        setState((prev) => ({
            ...prev,
            apiKey: '',
            clientName: '',
        }));
    };
    const handleChange = (key, value) => {


        setState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <div className={style.integrationCard}>

            <div className={style.cardContent}>
                <div className={style.cardIcon}>
                </div>
                <div className={style.cardDetails}>
                    <div className={style.flexBtn}>
                        <h3 className={style.cardTitle}>{title}</h3>

                        {!status &&
                            <button className={style.connectBtn} onClick={() => handleConnect()}>Connect</button>}

                        {status &&
                            <button className={style.connectBtn} onClick={() => handleDisconnect()}>Disconnect</button>
                        }

                    </div>
                    <p className={style.cardDescription}>{name}</p>
                </div>

            </div>

            <div className={style.logo}>
                <img src={logo} alt="" />
            </div>

            {status === true ?
                <div className={style.cardStatus}>
                    <span className={style.statusBadge}>✓ Connected</span>
                </div>
                :
                <div className={style.cardStatus}>
                    <span className={style.statusBadgeDisconnected}>✕ Disconnected </span>
                </div>
            }



            {state.isPopupOpen && (
                <div className={style.popupOverlay}>
                    <div className={style.popupContainer}>
                        <h2 className={style.popupTitle}>Connect Provider</h2>

                        <input
                            type="text"
                            className={style.popupInput}
                            value={state?.clientName || ""}
                            onChange={(e) => handleChange("clientName", e.target.value)}
                            placeholder="Enter client name"
                        />
                        {state.clientNameError && <span className={style.errorText}>{state.clientNameError}</span>}

                        <input
                            type="text"
                            className={style.popupInput}
                            value={state?.apiKey || ""}
                            onChange={(e) => handleChange("apiKey", e.target.value)}
                            placeholder="Enter API key"
                        />
                        {state.apiKeyError && <span className={style.errorText}>{state.apiKeyError}</span>}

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

export default ShimentCard;



{/* {status === true ?
                <div className={style.cardStatus}>
                    <span className={style.statusBadge}>✓ Connected</span>
                </div>
                :
                <div className={style.cardStatus}>
                    <span className={style.statusBadgeDisconnected}>✕ Disconnected </span>
                </div>
            } */}