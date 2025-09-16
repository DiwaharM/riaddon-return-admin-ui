import React from "react";

function DropDownForm({ type,onChange, data }) {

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
            <div className="text-box-input">
                <label className="optionName-label">Column Width *</label>
                <select
                    name="columnWidth"
                    value={data.columnWidth}
                    onChange={(e) => onChange(e,1)}
                    className="Size-chart-title"
                >
                    <option disabled value="">Select column width</option>
                    <option value="30">30%</option>
                    <option value="50">50%</option>
                    <option value="75">75%</option>
                    <option value="100">100%</option>
                </select>
            </div>


        </>

    )
}

export default DropDownForm;