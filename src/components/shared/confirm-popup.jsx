
import React from 'react';

const ConfirmPopup = ({ onClose, message }) => {
  return (
    <div className="custom-popup-overlay11c">
      <div className="custom-popup-content11c success-popup11c">
        <h2> {message}!</h2>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ConfirmPopup;
