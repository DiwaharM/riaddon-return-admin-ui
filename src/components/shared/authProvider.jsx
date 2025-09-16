import { createContext, useContext, useEffect, useState } from 'react';
import {getStorage, removeStorage, setStorage } from './common.functionality';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [valid, setValid] = useState(false);
  const setUserToken = () => {
    let token = getStorage('utoken');
    setValid(!!token);
    if (!token) logout();
  }
  useEffect(() => {
    setUserToken();
  }, [])
  const login = () => {
    let token = getStorage('utoken');
    setStorage('utoken', token)
    setValid(true);
    navigate('/dashboard')
  };

  const logout = () => {
    removeStorage('utoken');
    // clearStorage();
    setValid(false);
    // navigate('/auth')

  };

  return (
    <AuthContext.Provider value={{ valid, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
