import React from "react";

function RadioButtonForm({ type,onChange, data }) {


    console.log(data,"InputForm")
    return (
        <>
          
          <div className="text-box-input">
                <label className="optionName-label">Option Name *</label>
                <div className="option-name-error-msg-div">
                    <input
                    type={type}
                    name="optionName"
                    value={data.optionName}
                    onChange={(e) => onChange(e,1)}
                    placeholder="Enter title for the option Name"
                    className="option-name-error-msg"
                    error={data.error || false}
                    message={data.errorMessage || ''}
                />
                
                {data.error && 
                 <span className="error-message-option-name">{data.errorMessage}</span>
                }
                </div>
               
               
            </div>

            <div className="text-box-input">
                <label className="optionName-label">Option Label *</label>
                <input
                    type={type}
                    name="optionLabel"
                    value={data.optionLabel}
                    onChange={(e) => onChange(e,1)}
                    placeholder="Enter title for the option Label"
                    className="Size-chart-title"
                />
            </div>

            <div className="text-box-input">
                <label className="optionName-label">Help Text</label>
                <input
                    type={type}
                    name="helpText"
                    value={data.helpText}
                    onChange={(e) => onChange(e,1)}
                    placeholder="Enter title for the help Text"
                    className="Size-chart-title"
                />
            </div>
          


        </>

    )
}

export default RadioButtonForm;