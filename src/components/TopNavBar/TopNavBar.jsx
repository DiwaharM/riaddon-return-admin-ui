import React, { Suspense, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import './TopNavBar.css';
import SideNavBar from "../SideNavBar/SideNavBar.jsx";
import { useNavigate } from 'react-router-dom';
import { useAuth } from "../shared/authProvider.jsx";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";
import { configuration } from "../../config/server.configuration.js";
import Setting from "../settings/setting-page.jsx";
import AccountComponent from "../Account/account.jsx";
import PlansComponent from "../Plans/plans.jsx";
import PaymentComponent from "../Plans/payment.jsx";
import ActivePlanComponent from "../Plans/activePlan.jsx";
import ReturnPortalComponent from "../ReturnPortal/returnportal.jsx";
import ReturnReasonComponent from "../ReturnReason/returnreason.jsx";
import ViewAllReasons from "../ReturnReason/viewAllReasons.jsx";
import ExchangeComponent from "../Exchange/exchange.jsx";
import IntegrationComponent from "../integration/integration.jsx";
import ViewAllWareHouse from "../WareHousese/viewAllWareHouse.jsx";
import { CreateWareHouse } from "../WareHousese/wareHouse.jsx";
import CodConfiguration from "../COD-configuration/codConfiguration.jsx";
import ViewAllPackages from "../Packages/ViewAllPackages.jsx";
import CreatePackages from "../Packages/pakages.jsx";
import UpdatePackages from "../Packages/updatePackages.jsx";
import RefundComponent from "../Refunds/refunds.jsx";
import ViewAllEmailTemplate from "../Notifications/viewAllEmailTemplate.jsx";
import UpdateEmailTemplate from "../Notifications/emailTemplate.jsx";
import { UpdateWareHouse } from "../WareHousese/updateWareHouse.jsx";
import ReverseShipment from "../ReverseShipment/reverseShipment.jsx";
import ShipmentProviderComponent from "../ShipmentProvider/shipmentProvider.jsx";
import ViewAllOrderDetails from "../OrderDetails/viewAllOrder.jsx";
import SingleOrderDetails from "../OrderDetails/singleOrder.jsx";
import Dashboard from "../DashBoard/dashboard.jsx";
import ViewAllPolicy from "../Return Policy/viewAllReturnPolicy.jsx";
import CreatePolicy from "../Return Policy/returnpolicy.jsx";
import UpdatePolicy from "../Return Policy/updateReturnPolicy.jsx";
import { ViewAllPaymentProvider } from "../PaymentProvider/viewAllPaymentProvider.jsx";
import ViewAllAutomation from "../Automation/viewAll-Automation.jsx";
import CreateAutomation from "../Automation/createAutomation.jsx";
import UpdateAutomation from "../Automation/updateAutomation.jsx";
import ViewAllWebHooks from "../WebHooks/viewAllWebHooks.jsx";
import CreateWebHook from "../WebHooks/createWebHook.jsx";
import UpdateWebHook from "../WebHooks/updateWebHooks.jsx";
import ReturnReasonViewComponent from "../ReturnReason/viewSingleReason.jsx";




const TopNavBar = (props) => {
    let data = {
        client: props?.client,
        showPassword: false,
        menuOpen: true,
        showDropdown: false,
        isLoading: false,
        setting: '',
        menu: [],
        title: '',
        isLoading: false

    }
    const { valid, logout } = useAuth();
    const [expanded, setExpanded] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [state, setState] = useState(data);
    const [shopDetails, setShopDetails] = useState({});

    let navigate = useNavigate()
    useEffect(() => {
        // const utoken = localStorage.getItem('utoken')
        // console.log('utoken', utoken);
        // if (utoken) getShopDetails(setShopDetails);
        // const timer = setTimeout(() => {
        //     setIsLoading(false);
        //   }, 1000);
        //   return () => clearTimeout(timer);
    }, [])
    const fetchMenuPermission = async () => {
        const utoken = sessionStorage.getItem('utoken')
        const serviceUrl = configuration.url.replace('/graphql', '');
        try {
            setState((prev) => ({ ...prev, isLoading: true }))
            const response = await fetch(`${serviceUrl}/getUserMenuPermission`, { headers: { utoken } });

            if (!response.ok) {
                setState((prev) => ({ ...prev, isLoading: false }))
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();
            if (data) { setState((prev) => ({ ...prev, menu: data, isLoading: false })) }
        } catch (error) {
            console.error('Error fetching books:', error);
        }
    };

    const toggleMenu = () => {
        setState((prevState) => ({
            ...prevState,
            menuOpen: !state.menuOpen,
        }));
    };



    const logOut = () => {
        logout();
    }
    // const updatedDashboardList = updateEnableValues(state?.menu, menuData?.menu);


    if (isLoading) {
        return <LoadingIcon type={2} />;
    }




    return (
        <div>
            <nav className='topnavbar'>
                {/*                 
                <div className="menu-icon" onClick={toggleMenu}>
                    <Icon type='menuicon'></Icon>
                </div> */}
                <div className="headerTitle"></div>




            </nav>
            <div> <SideNavBar expandMenu={() => setExpanded(!expanded)} menuOpen={state.menuOpen} menuList={state?.menuOpen} /></div>

            <div className={`sideNavContent ${expanded ? 'openMenu' : 'closeMenu'}`}>



                <Routes>
                    <Route path={'/help'} element={

                        <Suspense fallback="loading">
                            <Setting />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/create-packages'} element={

                        <Suspense fallback="loading">
                            <CreatePackages />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/packages'} element={

                        <Suspense fallback="loading">
                            <ViewAllPackages />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/refunds'} element={

                        <Suspense fallback="loading">
                            <RefundComponent />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/notifications'} element={

                        <Suspense fallback="loading">
                            <ViewAllEmailTemplate />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/update-emailTemplate/:id'} element={

                        <Suspense fallback="loading">
                            <UpdateEmailTemplate />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/update-warehouse/:id'} element={

                        <Suspense fallback="loading">
                            <UpdateWareHouse />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/reverse-shipment'} element={

                        <Suspense fallback="loading">
                            <ReverseShipment />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/developer-tools'} element={

                        <Suspense fallback="loading">
                            <ViewAllWebHooks />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/create-webhook'} element={

                        <Suspense fallback="loading">
                            <CreateWebHook />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/update-webhook/:id'} element={

                        <Suspense fallback="loading">
                            <UpdateWebHook />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/shipment-provider'} element={

                        <Suspense fallback="loading">
                            <ShipmentProviderComponent />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/returns'} element={

                        <Suspense fallback="loading">
                            <ViewAllOrderDetails />
                        </Suspense>

                    } >
                    </Route>



                    <Route path={'/home'} element={

                        <Suspense fallback="loading">
                            <Dashboard />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/vieworder-details/:id'} element={

                        <Suspense fallback="loading">
                            <SingleOrderDetails />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/update-packages/:id'} element={

                        <Suspense fallback="loading">
                            <UpdatePackages />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/update-policy/:id'} element={

                        <Suspense fallback="loading">
                            <UpdatePolicy />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/payment-provider'} element={

                        <Suspense fallback="loading">
                            <ViewAllPaymentProvider />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/create-policy'} element={

                        <Suspense fallback="loading">
                            <CreatePolicy />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/return-portal'} element={

                        <Suspense fallback="loading">
                            <ReturnPortalComponent />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/policies'} element={

                        <Suspense fallback="loading">
                            <ViewAllPolicy />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/automation'} element={

                        <Suspense fallback="loading">
                            <ViewAllAutomation />
                        </Suspense>

                    } >
                    </Route>
                    <Route path={'/create-automation'} element={

                        <Suspense fallback="loading">
                            <CreateAutomation />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/update-automation/:id'} element={

                        <Suspense fallback="loading">
                            <UpdateAutomation />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/view-reason/:id'} element={
                        <Suspense fallback="loading">
                            <ReturnReasonViewComponent />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/exchange'} element={
                        <Suspense fallback="loading">
                            <ExchangeComponent />
                        </Suspense>

                    } >
                    </Route>



                    <Route path={'/return-reason'} element={

                        <Suspense fallback="loading">
                            <ReturnReasonComponent />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/returnreasons'} element={

                        <Suspense fallback="loading">
                            <ViewAllReasons />
                        </Suspense>

                    } >
                    </Route>

                    <Route path={'/account'} element={
                        <Suspense fallback="loading">
                            <AccountComponent />
                        </Suspense>
                    } >

                    </Route>

                    <Route path={'/warehouses'} element={
                        <Suspense fallback="loading">
                            <ViewAllWareHouse />
                        </Suspense>
                    } >

                    </Route>

                    <Route path={'/create-warehouse'} element={
                        <Suspense fallback="loading">
                            <CreateWareHouse />
                        </Suspense>
                    } >

                    </Route>

                    <Route path={'/cod-configuration'} element={
                        <Suspense fallback="loading">
                            <CodConfiguration />
                        </Suspense>
                    } >

                    </Route>

                    <Route path={'/plans'} element={
                        <Suspense fallback="loading">
                            <PlansComponent />
                        </Suspense>
                    } >

                    </Route>


                    <Route path={'/payment'} element={
                        <Suspense fallback="loading">
                            <PaymentComponent />
                        </Suspense>
                    } >

                    </Route>


                    <Route path={'/activeplan'} element={
                        <Suspense fallback="loading">
                            <ActivePlanComponent />
                        </Suspense>
                    } >

                    </Route>

                    <Route path={'/integration'} element={
                        <Suspense fallback="loading">
                            <IntegrationComponent />
                        </Suspense>
                    } >

                    </Route>
                </Routes>




            </div>
            {state.isLoading && <LoadingIcon type={2} />}
        </div>

    );

};

export default TopNavBar;