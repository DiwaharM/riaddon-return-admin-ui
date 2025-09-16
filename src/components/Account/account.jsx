import React, { useEffect, useState } from "react";
import { appSubscriptionCancel, getShopDetails } from "./functionality.js";
import './account.css';
import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';
import { getRecurringPlanDetails } from "../Plans/functionality.js";
import { useNavigate } from "react-router-dom";
import DeleteConfirm from "../shared/deleteconfirm.jsx";


export const AccountComponent = () => {


  const initialData = {
    shopDetails: {},
    shopId: '',
    shop: '',
    isLoading: false,
    status: '',
    name: '',
    showConfirmBox: false,
    account: {}
  }
  const [state, setState] = useState(initialData);

  const navigate = useNavigate();

  console.log(state, "state")


  useEffect(() => {
    getRecurringPlanDetails(setState, navigate)
    getShopDetails(setState);
  

  }, []);

  const toggleConfirmBox = () => {
    setState((prev) => ({
      ...prev,
      showConfirmBox: !state.showConfirmBox

    }));
  };
  const handleConfirmedCancelSubscription = async () => {
    appSubscriptionCancel()
    setState((prev) => ({
      ...prev,
      showConfirmBox: false

    }));
  }
  return (
    <div className="account-page-admin">
      {state.showConfirmBox && (
        <DeleteConfirm
          isOpen={state.showConfirmBox}
          title={'Are you sure you want cancel subscription?'}
          actionBtn={'Confirm'}
          onClose={() => { setState((prev) => ({ ...prev, showConfirmBox: false })) }}
          onConfirm={() => handleConfirmedCancelSubscription()}
        />
      )}

      <div className="accout-page-width100">
        <div className="shop-info-box">
          <div className="shop-info-section">
            <div className="shop-info-text">Shop Info</div>
          </div>
          <div className="integrated-text">Integrated with Shopify store</div>
          <div className="integrated-text">Shop ID: {state?.shopId}</div>
          <div className="integrated-text">Shop: <span className="text-transform-shop">{state?.shop}</span></div>
        </div>
        <div className="shop-billing-box">
          <div className="shop-info-section">
            <div className="shop-info-text">Shop Billing</div>
          </div>
          <div className="integrated-text">BILLING: handled by Shopify billing</div>
          <div className="integrated-text">PLAN: {state?.plan?.name}</div>
          {/* {data.billingOn && data.status == 'active' && <div className="integrated-text">BILLING DATE: {dateOnlyString}</div>} */}
          {<div className="integrated-text">STATUS: {state?.plan?.status}</div>}


          { state?.plan?.status === 'active'&& (
            <div className="cancel-subscription-div">
              {state?.plan?.price !== '0' &&
              <button onClick={toggleConfirmBox} className="cancel-subscripton-button">
                Cancel my subscription
              </button>}
            </div>
          )}

        </div>
      </div>
      {state?.isLoading && <LoadingIcon />}

    </div>
  );
};

export default AccountComponent;
