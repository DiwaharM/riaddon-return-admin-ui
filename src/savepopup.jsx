
import React from 'react';
import { routerConfig } from './config'
import {  Link } from 'react-router-dom';

const SuccessPopup = ({ onClose }) => {
  return (
    <div className="custom-popup-overlay11c">
      <div className="custom-popup-content11c success-popup11c">
        <h2> Saved Successfully!</h2>
        
     <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default SuccessPopup;
