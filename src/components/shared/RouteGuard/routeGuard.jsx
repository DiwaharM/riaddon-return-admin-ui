import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSplitedUrls, isPathValid } from './routeGuard.functionallity';




const RouteProvider = ({ children, menuList }) => {
    const params = useLocation();
    const result = getSplitedUrls(params?.pathname, "/");
    const isPathValidInMenu = isPathValid(menuList, result);

    if (isPathValidInMenu == true) {
        return children;
    } else {
        return <div style={{ fontFamily: 'sans-serif', textAlign: 'center' }}><h2>Page Not Found</h2></div>;
    }


};

export { RouteProvider };
