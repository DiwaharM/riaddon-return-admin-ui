
import React from 'react';
import {  Link } from 'react-router-dom';

const ConfirmPopupPackage = ({ onClose,navigateLink}) => {
  return (
    <div className="custom-popup-overlay11c">
      <div className="custom-popup-content11c success-popup11c">
      <h2> Saved Successfully!</h2>
        <Link to={`/${navigateLink}`}>
        <button onClick={onClose}>Close</button>
        </Link>
      </div>
    </div>
  );
};

export default ConfirmPopupPackage;
