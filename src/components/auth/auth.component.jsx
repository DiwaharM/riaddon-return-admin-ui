import { createContext, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { install, login } from './login.functionality';
import { client } from '../../config/graphql.configuration';
import './auth.css'

export const AuthComponent = () => {
  console.log('started')
  const { search } = useLocation();
  const navigate = useNavigate();
  const urlSearchParams = new URLSearchParams(search);
  const params = Object.fromEntries(urlSearchParams.entries());
  console.log(params, "paramsss")

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if ('code' in params) {
      install(client, params, navigate)
    } else if ('shop' in params) {
      login(client, params, navigate)
      setLoading(false)
    } else {
      alert('Invalid Access');
    }
  }, []);

  return (
    <>
      {'shop' in params && !('code' in params) && (
        <div className="loading-container">
          <div className="login-banner-img">
            <span className="loading-text">Processing...</span>
            <img src={require('../../assets/images/istockphoto1.png')} alt="Processing" />
          </div>
        </div>
      )}
      {'code' in params && (
        <div className="loading-container">
          <div className="login-banner-img">
            <span className="loading-text">Installing...</span>
            <img src={require('../../assets/images/istockphoto1.png')} alt="Installing" />
          </div>
        </div>
      )}
    </>
  )
};
