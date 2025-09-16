import { useEffect, useState } from "react";

import './setting.css';


import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

export const Settings = () => {

  const data = {
    settingData: {} || null,
    popup: false,
    unsaveData: false,
    showSuccessPopup: false,
    isLoading: false
  }


  const [state, setState] = useState(data);

  

 











  return (

    <div className="setting-page-admin">





      <div className='General-Settings'><h1 className="border-line">Setup Guide</h1></div>


      <div className="set-up-guide-page">
        <div className="theme-text-guide">1. From your Shopify admin, click Apps.</div>
        <div className="theme-text-guide-logo">
          <img src={require('../../assets/images/appspage.png')} alt="Step 1" />
        </div>

        <div className="theme-text-guide">2. Search RI-Return and Exchange and select the app.</div>
        <div className="theme-text-guide-logo">
          <img src={require('../../assets/images/returnapp.png')} alt="Step 2" />
        </div>

        <div className="theme-text-guide">3. Click Return Portal menu enable the app.</div>
        <div className="theme-text-guide-logo">
          <img src={require('../../assets/images/enable.png')} alt="Step 3" />
        </div>

        
      </div>
      {state?.isLoading && <LoadingIcon />}


    </div>

  );

};

export default Settings;

