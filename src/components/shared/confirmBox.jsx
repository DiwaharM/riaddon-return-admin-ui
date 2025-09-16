import React, { useState, useEffect } from 'react';
import { routerConfig } from '../../config'
import {  Link } from 'react-router-dom';

// import './ViewAllSizeChart.css'
// import ('../viewAllSizeChart/')


const ConfirmBox = ({ isOpen, onClose, confirm, id, title, actionBtn,route }) => {
    const handleConfirm = () => {
        onClose(true);
      };
    const handleClose = () => {
        onClose(false);
    };
    return (
        <div className={`dialog ${isOpen ? 'open' : ''}`}>
            <div>
                <div className='dialogHeader'><h3> {title}</h3></div>

                <div className='actionBox'>
                    <div>
      <Link to={`/sizechart`}> <button className='saveBtn1c' onClick={handleConfirm}>{actionBtn}</button></Link>

                       
                    </div>
                    <div>
                        <button onClick={handleClose} className='cancelBtn1c'>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default ConfirmBox