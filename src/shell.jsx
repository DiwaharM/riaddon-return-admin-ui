import React, { Suspense, useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { client } from "./config/graphql.configuration.js";
import { AuthGuard } from "./components/shared/authGuard.jsx";
import TopNavBar from './components/TopNavBar/TopNavBar.jsx';
import LoginPage from './components/login-page/login-page.jsx';
import LoadingIcon from "./components/shared/loading-icon/loading-icon.jsx";
import './shell.css'
import { AuthProvider } from "./components/shared/authProvider.jsx";
import {RouterAuthProvider} from "./routerAuthProvider.jsx";
import { AuthComponent } from "./components/auth/auth.component.jsx";
import TestApp from "./components/shared/test.jsx";
function App() {
    const location = useLocation();
    const [loading, setLoading] = useState(true);
 
    useEffect(() => {
        const delay = setTimeout(() => {
            setLoading(false);
        }, 500);
 
        return () => clearTimeout(delay);
    }, []);

    return (
        <div>
            {!loading ? 
            <AuthProvider>
                    <ApolloProvider client={client}>
                    
                            <Routes>
                            <Route path={'/auth'} element={
                                <Suspense fallback={<LoadingIcon type={2} />}>
                                    <AuthComponent />
                                </Suspense>
                            } >
                            </Route>
                            {/* <Route path={'/ri-return'} element={
                                <Suspense fallback={<LoadingIcon type={2} />}>
                                    <TestApp />
                                </Suspense>
                            } >
                            </Route> */}
                            </Routes>
                            {location.pathname !== '/auth' && location.pathname !== 'ri-return' && <TopNavBar client={client} />}
                        {/* </AuthGuard> */}
                    </ApolloProvider>
            </AuthProvider>
            : <LoadingIcon type={2} />}
        </div>
    );
}

export default App;

