import React from "react";

function Input({ type, name, placeholder,value,required,label,onChange}) {

   

    return (
        <div className="text-box-input">
          <label className="optionName-label"> <span>{label}</span>
                {required && <span className="required">*</span>
                }</label>
            <input type={type} name={name} className="Size-chart-title" placeholder={placeholder}
                value={value} required={required} onChange={(e) => onChange(e)}
                //  readOnly={readOnly} onChange={(e) => onChange(e)} minLength={minlength}
                // maxLength={maxlength} onKeyDown={onKeyDown ? (e) => onKeyDown(e) : null}
                 />
            {/* {type != 'hidden' && */}
             {/* <label  className="inputLabel">
                <span>{label}</span>
                {required && <span className="required">*</span>
                }
            </label> */}
            {/* } */}
            {/* {(error || patternError) && <div className="inputError">{patternMessage ? patternMessage : message}</div>} */}
        </div>
    )
}

export default Input