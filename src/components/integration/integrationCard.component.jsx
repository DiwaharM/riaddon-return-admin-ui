import React, { useEffect, useState } from 'react';
import style from "./integration.module.scss"
import { createIntegration, getSingleIntegrations, updateIntegrationStatus } from './functionality';
import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';

const IntegrationCard = ({ icon, title, description, status, getAllIntegration }) => {

    const data = {

        isPopupOpen: false,
        clientId: '',
        integrationData: [],
        isLoading: false,
        clientIdError:'',
        status:'',
        connector:''



    }

    const [state, setState] = useState(data);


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
            isPopupOpen: false
        }));
    };

    const handleSave = () => {

      
        if (!state.clientId) {
            setState((prev) => ({
                ...prev,
                clientIdError: !state.clientId ? "clientId  is required." : "",
            }));
            return;
        }

        const input = {
            clientId: state.clientId,
            connector: description,
            status: true

        }

        createIntegration(input, setState, getAllIntegration)
        setState((prev) => ({
            ...prev,
            isPopupOpen: false,
            clientIdError: "",

        }));
    };
    const handleDisconnect = () => {
        const input = {
            connector: description,
            status: false
        }

        updateIntegrationStatus(input, setState, getAllIntegration)

    };
    const handleChange = (input) => {
        console.log("Saved input:", input);

        setState((prev) => ({
            ...prev,
            clientId: input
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
                    <p className={style.cardDescription}>{description}</p>
                </div>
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
                        <h2 className={style.popupTitle}>Connect Integration</h2>
                        <input
                            type="text"
                            className={style.popupInput}
                            value={state?.clientId}
                            onChange={(e) => handleChange(e.target.value)}
                            placeholder="Enter text here"

                        />
                        {state.clientIdError && <span className={style.errorText}>{state.clientIdError}</span>}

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

export default IntegrationCard;
