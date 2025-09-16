import React, { useState, useEffect } from 'react';
import {  Link } from 'react-router-dom';
// import './ViewAllSizeChart.css'



const DeleteConfirm = ({ isOpen, onClose, confirm, id, title, actionBtn,onConfirm }) => {
    const handleConfirm = () => {
        onClose(true);
      };
    const handleClose = () => {
        onClose(false);
    };
    return (
        <div className={` dialog ${isOpen ? 'open' : ''}`}>

          <div  className='dialogContent'>
                <div className='dialogHeader'><h3> {title}</h3></div>

                <div className='actionBox'>
                    <div>
       <button className='saveBtn1c' onClick={onConfirm}>{actionBtn}</button>

                       
                    </div>
                    <div>
                        <button onClick={handleClose} className='cancelBtn1c'>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default DeleteConfirm;