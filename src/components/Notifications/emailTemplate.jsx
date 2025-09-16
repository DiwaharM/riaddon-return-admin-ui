import React, { useEffect, useRef, useState } from "react";
import SuccessPopup from "../../savepopup.jsx";
import { useNavigate, useParams } from "react-router-dom";
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { getEmailTemplate, updateEmailTemplate } from "./functionality.js";
import RichTexhEditor from "../shared/RichTextEditor.jsx";
import { toolbarOptions } from "../shared/toolbarOptions.jsx";

export const UpdateEmailTemplate = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const quillRef = useRef(null);

    const initialState = {
        showSuccessPopup: false,
        collectionOptional: false,
        isLoading: false,
        validationPopup: false,
        subject: "",
        message: "",
        cc: "",
        bcc: "",
        originalData: null, // Stores the original data for comparison
        isChanged: false, // Tracks whether changes have been made
        emailData:false,
        isEdit:false
    };

    const [state, setState] = useState(initialState);

    console.log("isChanged",state.isChanged)

    useEffect(() => {
            getRecurringPlanDetails(setState, navigate);
            getEmailTemplate(id, setState);
           
    }, [id, navigate]);

    const handleTitleChange = (fieldName, value) => {
        setState((prevState) => {
            const updatedState = {
                ...prevState,
                [fieldName]: value, isEdit:true
            };
            return {
                ...updatedState,
                // isChanged: isEqual(updatedState, updatedState.originalData) && state?.isEdit,
                isChanged:true,
                isEdit:true



            };
        });
    };

    const isEqual = (data1, data2) => {
        return (
            data1?.subject === data2?.subject &&
            data1?.message === data2?.message &&
            data1?.cc === data2?.cc &&
            data1?.bcc === data2?.bcc
        );
    };

    const handleClosePopup = () => {
        setState((prev) => ({
            ...prev,
            showSuccessPopup: false,
        }));
    };

    const handleBack = () => {
        navigate("/notifications");
    };

    const insertVariable = (variable) => {
        const quill = quillRef.current?.getEditor();
        if (quill) {
            const cursorPosition = quill.getSelection()?.index || 0;
            quill.insertText(cursorPosition, variable);
            quill.setSelection(cursorPosition + variable.length);
        }
    };

    const dynamicVariables = [
        "{{customer_name}}",
        "{{order_number}}",
        "{{order_id}}",
        "{{ran}}",
        "{{request_type}}",
        "{{return_reason}}",
        "{{product_title}}",
        "{{currency}}",
        "{{refund_amount}}",
        "{{customer_email}}",
        "{{sender_email}}",
        "{{store_name}}",
        "{{store_url}}",
        "{{customer_phone}}",
        "{{label_url}}",
        "{{rejection_reason}}"
    ];

    const handleSaveChange = async () => {
        const requiredFields = ["subject", "message"];

        const isAnyFieldEmpty = requiredFields.some(
            (field) => state[field] === ""
        );

        if (isAnyFieldEmpty) {
            setState((prevState) => ({
                ...prevState,
                validationPopup: true,
            }));
            return;
        }

        const input = {
            subject: state.subject || "",
            message: state.message || "",
            cc: state.cc || "",
            bcc: state.bcc || "",
        };

         updateEmailTemplate(id, input, setState);

         if(state?.validationPopup === false){
            setState((prev) => ({
                ...prev,
                showSuccessPopup: true,
                originalData: { ...input },
                isChanged: false, 
            }));
         }
       
    };

    if(state?.emailData){
        return (
            <div className="ri-retrun-portal-page">
                <div className="ri-portal-save-button-reason">
                    <button onClick={handleBack} className="portal-back">
                        Back
                    </button>
                    <button
                        onClick={handleSaveChange}
                        className="portal-save"
                        disabled={!state.isChanged} // Disable button if no changes
                    >
                        Update
                    </button>
                </div>
    
                {state.showSuccessPopup && <SuccessPopup onClose={handleClosePopup} />}
                {state.validationPopup && (
                    <div className="custom-popup-overlay">
                        <div className="custom-popup-content custom-popup-content-error-msg">
                            <div className="error-text">Please fill in all fields.</div>
                            <button
                                className="error-close-btn"
                                onClick={() =>
                                    setState((prev) => ({
                                        ...prev,
                                        validationPopup: false,
                                    }))
                                }
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
    
                <div className="right-panel-flex">
                    <div className="email-template">
                        <h2>{state.event}</h2>
                        <div>
                            <div className="ri-ware-house-name">Subject</div>
                            <div className="email-input">
                                <input
                                    type="text"
                                    name="subject"
                                    value={state.subject}
                                    onChange={(e) =>
                                        handleTitleChange("subject", e.target.value)
                                    }
                                    placeholder="Enter subject"
                                />
                            </div>
    
                            <div className="ri-ware-house-name">CC</div>
                            <div className="email-input">
                                <input
                                    type="text"
                                    name="cc"
                                    value={state.cc}
                                    onChange={(e) =>
                                        handleTitleChange("cc", e.target.value)
                                    }
                                    placeholder="Enter cc"
                                />
                            </div>
    
                            <div className="ri-ware-house-name">BCC</div>
                            <div className="email-input">
                                <input
                                    type="text"
                                    name="bcc"
                                    value={state.bcc}
                                    onChange={(e) =>
                                        handleTitleChange("bcc", e.target.value)
                                    }
                                    placeholder="Enter bcc"
                                />
                            </div>
    
                            <div className="ri-ware-house-name">Message</div>
    
                            <RichTexhEditor
                                ref={quillRef}
                                theme="snow"
                                name="message"
                                value={state.message}
                                modules={toolbarOptions}
                                onChange={(e) => {
                                    // if (value !== state.message) {
                                        handleTitleChange("message", e);
                                    // }
                                }}
                                placeholder="Enter Template Content"
                            />
                        </div>
                    </div>
    
                    <div className="right-panel">
                        <h3> Variables</h3>
                        <p>
                            Use variables to display dynamic data in the email
                            templates. Find the list of available variables below.
                        </p>
                        <ul>
                            {dynamicVariables.map((variable, index) => (
                                <li key={index}>
                                    <button
                                        type="button"
                                        className="variable-button"
                                        onClick={() => insertVariable(variable)}
                                    >
                                        {variable}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
    
                {state.isLoading && <LoadingIcon />}
            </div>
        );
    }

    
};

export default UpdateEmailTemplate;
