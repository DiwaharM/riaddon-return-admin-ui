import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { createWareHouse } from "./functionality.js";

import countryDetails from "../../assets/country.json"
import ConfirmPopupPackage from "../shared/package-save-popup.jsx";

export const CreateWareHouse = () => {

    const navigate = useNavigate();

    const data = {
        showSuccessPopup: false,
        collectionOptional: false,
        isLoading: false,
        validationPopup: false,
        warehouseCode: '',
        warehouseName: '',
        addressLine1: '',
        addressLine2: '',
        addressLine3: '',
        country: '',
        state: '',
        city: '',
        pinCode: '',
        phoneNo: '',
        selectedCountry: "",
        selectedState: "",
        states: [],
        cities: [],
        error: false,
        message: '',
        validationMessage: '',
        validationMessagePhone:''

    }

    const [state, setState] = useState(data);

    console.log("state", state)


    const cleanedCountryDetails = Object.keys(countryDetails).reduce((acc, key) => {
        const cleanedKey = key.split(' ?')[0]; // Get the part before the '?'
        acc[cleanedKey] = countryDetails[key]; // Add cleaned key and value to the new object
        return acc;
    }, {});


    const handleCountryChange = (event) => {
        const selectedCountry = event.target.value;

        setState((prevLocation) => ({
            ...prevLocation,
            selectedCountry,
            selectedState: "",
            city: "",
            states: Object.keys(cleanedCountryDetails[selectedCountry] || []),
            cities: [],
        }));
    };

    const handleStateChange = (event) => {
        const selectedState = event.target.value;

        setState((prevLocation) => ({
            ...prevLocation,
            selectedState,
            city: "",
            cities: cleanedCountryDetails[state.selectedCountry][selectedState] || [],
        }));
    };

    const handleCityChange = (event) => {
        const city = event.target.value;

        setState((prevLocation) => ({
            ...prevLocation,
            city,
        }));
    };
    useEffect(() => {
        getRecurringPlanDetails(setState, navigate)
    }, []);

    function handleTitleChange(fieldName, value) {
        setState(prevState => ({
            ...prevState, error: false,
            [fieldName]: value
        }));
    }

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false
        }));
    };

    const handleBack = () => {
        navigate('/warehouses')
    };







    const handleSaveChange = async () => {

        const requiredFields = [
            'warehouseName',
            'addressLine1',
            'selectedCountry',
            'selectedState',
            'city',
            'pinCode',
            'phoneNo'
        ];

        const isAnyFieldEmpty = requiredFields.some(field => {
            const value = state[field];
            return typeof value === 'string' && value.trim() === "";
        });

        if (isAnyFieldEmpty) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }

        if (state?.pinCode?.trim().length !== 6) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
                validationMessage: "Pin code must be exactly 6 digits."
            }));
            return;
        }

        if (state?.phoneNo?.trim().length !== 10) {
            setState(prevState => ({
                ...prevState,
                validationPopup: true,
                validationMessagePhone: "Phone No must be exactly 10 digits."
            }));
            return;
        }
        if (state?.error) {
            setState(prevState => ({
                ...prevState,
                message: state.message,
            }));
        } else {
            setState(prevState => ({
                ...prevState,
                message: '',
                error: false
            }));

        }
        const input = {
            warehouseCode: state?.warehouseCode || '',
            warehouseName: state?.warehouseName || '',
            addressLine1: state?.addressLine1 || '',
            addressLine2: state?.addressLine2 || '',
            addressLine3: state?.addressLine3 || '',
            country: state?.selectedCountry || '',
            state: state?.selectedState || '',
            city: state?.city || '',
            pinCode: state?.pinCode || '',
            phoneNo: state?.phoneNo || '',
        };

        if (!isAnyFieldEmpty && !state.error) {
            createWareHouse(input, setState)

        }
    };


    return (
        <div className="ri-retrun-portal-page">
            <div className="ri-portal-save-button-reason" >
                <button onClick={handleBack} className="portal-back">Back</button>
                <button onClick={handleSaveChange} className="portal-save">Save</button>
            </div>

            {/* {state?.showSuccessPopup && (
                <SuccessPopup onClose={handleClosePopup} />
            )} */}

            {state.showSuccessPopup && <ConfirmPopupPackage
                onClose={handleClosePopup}
                navigateLink={'warehouses'}
            />}

            {state.validationPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-content custom-popup-content-error-msg">
                        <div className="error-text">Please fill in all fields.</div>
                        <button className="error-close-btn" onClick={() => setState((prev) => ({ ...prev, validationPopup: false }))}>Close</button>
                    </div>
                </div>
            )}

            <div className="ri-return-reason">
                <div className="text1-box-width50">

                    <div className="ri-ware-house-name">Ware House Name *</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="warehouseName"
                            value={state?.warehouseName}
                            onChange={(e) => handleTitleChange('warehouseName', e.target.value)}
                            placeholder="Enter warehouseName"
                            maxLength={50}

                        />

                    </div>
                    {state?.error && <div className="ri-ware-house-name-exit">{state?.message}</div>}



                    <div className="ri-ware-house-name">Warehouse code(Optional)</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="warehouseCode"
                            value={state?.warehouseCode}
                            onChange={(e) => handleTitleChange('warehouseCode', e.target.value)}
                            placeholder="e.g 12345"
                        />
                    </div>

                    <div className="ri-ware-house-name">Address Line 1 *</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="addressLine1"
                            value={state?.addressLine1}
                            onChange={(e) => handleTitleChange('addressLine1', e.target.value)}
                            placeholder="Enter addressLine1"
                        />
                    </div>

                    <div className="ri-ware-house-name">Address Line 2 (Optional)</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="addressLine2"
                            value={state?.addressLine2}
                            onChange={(e) => handleTitleChange('addressLine2', e.target.value)}
                            placeholder="Enter addressLine2"
                        />
                    </div>
                    <div className="ri-ware-house-name">Address Line 3 (Optional)</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="addressLine3"
                            value={state?.addressLine3}
                            onChange={(e) => handleTitleChange('addressLine3', e.target.value)}
                            placeholder="Enter addressLine3"
                        />
                    </div>

                    <div className="ri-ware-house-name">Country/Region *</div>
                    <div className="ware-house-input">
                        <select
                            id="country"
                            value={state.selectedCountry}
                            onChange={handleCountryChange}
                        >
                            {Object.keys(cleanedCountryDetails).map((countryCode) => (
                                <option key={countryCode} value={countryCode}>
                                    {countryCode}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="ri-ware-house-name">State/Province *</div>
                    <div className="ware-house-input">
                        <select
                            id="state"
                            value={state.selectedState}
                            onChange={handleStateChange}
                            disabled={!state.selectedCountry}
                        >
                            <option>Select Your State</option>
                            {state.states.map((state) => (
                                <option key={state} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="ri-ware-house-name">City *</div>
                    <div className="ware-house-input">
                        <input
                            id="city"
                            type="text"
                            value={state.city}
                            onChange={handleCityChange}
                            placeholder="Type your city"
                            list="citySuggestions"
                            disabled={!state.selectedState}
                        />
                        <datalist id="citySuggestions">
                            {state.cities.map((city) => (
                                <option key={city} value={city}>
                                    {city}
                                </option>
                            ))}
                        </datalist>
                    </div>



                    <div className="ri-ware-house-name">Pincode/Zipcode *</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="pinCode"
                            value={state?.pinCode}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                if (value.length <= 6) {
                                    handleTitleChange('pinCode', value);
                                }
                            }}
                            placeholder="Enter pinCode"
                            maxLength={6}
                            inputMode="numeric"
                            pattern="[0-9]*"
                        />


                    </div>
                    {state?.validationMessage &&
                        <div className="ri-ware-house-name-exit">{state?.validationMessage}</div>}

                    <div className="ri-ware-house-name">Phone Number *</div>
                    <div className="ware-house-input">
                        <input
                            type="text"
                            name="phoneNo"
                            value={state?.phoneNo}
                            onChange={(e) => {
                                const value = e.target.value;
                                if (/^\d*$/.test(value) && value.length <= 10) {
                                    handleTitleChange('phoneNo', value);
                                }
                            }}
                            placeholder="Enter phoneNo"
                        />

                    </div>

                    {state?.validationMessagePhone &&
                        <div className="ri-ware-house-name-exit">{state?.validationMessagePhone}</div>}


                    <div>

                    </div>

                </div>
            </div>


            {state?.isLoading && <LoadingIcon />}


        </div>
    );
};

export default CreateWareHouse;
