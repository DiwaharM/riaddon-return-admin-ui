import React, { useState, useEffect } from 'react';
import './login-page.css';
import { useNavigate } from 'react-router-dom';
import { Icon, Form } from 'shell-mfe-package';
import { CheckOtpEmail, handleInputChange, handleLoginSubmit, resendOtp } from "./login-page.functionality.js"
import { useAuth } from '../shared/authProvider.jsx';
// import { clearStorage } from '../shared/common.functionality.js';
import LoadingIcon from '../shared/loading-icon/loading-icon.jsx';

const LoginForm = (props) => {
  let navigate = useNavigate()
  let { login } = useAuth();
  let data = {
    client: props.client,
    formValue: {},
    errorField: {},
    userId: '',
    loginError: '',
    login: '',
    loginSuccess: '',
    verify: false,
    id: '',
    showPassword: false,
    isLoading: false,
    navigate: navigate
  }
  const [state, setState] = useState(data)
  useEffect(() => {
    // clearStorage()
  }, [])
  const pwdVisible = () => {
    setState((prevState) => ({
      ...prevState,
      showPassword: !prevState.showPassword,
    }));
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleLoginSubmit(e, state, setState, props, login);
    }
  };

  return (
    <div className="loginForm">
      <div className="loginContainer">
        <h1>Login</h1>
        <div className="input-container">
          <Form
            type="textOutline"
            inputType='email'
            placeholder='Email Id'
            onChange={(e) => handleInputChange(e, state, setState)}
            name='emailId'
            id='emailId'
            label='Email Id'
            required={true}
            onKeyDown={handleSearchKeyDown}
            error={state?.errorField['emailId']}
            message={'Email Id is required'}
          />
        </div>
        <div className="input-container">
          <Form
            type="iconinputOutline"
            inputType={state.showPassword ? 'text' : 'password'}
            placeholder='Password'
            onChange={(e) => handleInputChange(e, state, setState)}
            name='password'
            id='password'
            label='Password'
            required={true}
            onKeyDown={handleSearchKeyDown}
            error={state?.errorField['password']}
            message={'Password Incorrect'}
            onClick={pwdVisible}
            icon={<Icon type={state.showPassword ? 'visibilityicon' : 'visibilityofficon'} />}
          />
        </div>

        {state.verify && (
          <div className="input-container">
            <Form
              type="textOutline"
              inputType='number'
              placeholder='Enter Your OTP'
              onChange={(e) => handleInputChange(e, state, setState)}
              name='otp'
              id='otp'
              label='OTP'
              required={true}
              error={state?.errorField['otp']}
              message={'OTP Incorrect'}
            />
          </div>
        )}
        {state.verify && <div onClick={(e) => resendOtp(state, setState)} className="resendOtp">Resend OTP</div>}
        {state.loginError && <p className="warningMsg">{state.loginError}</p>}
        {state.loginSuccess && <p className="successMsg">{state.loginSuccess}</p>}

        {/* <button className="loginButton" type="submit" onClick={(e) => handleLoginSubmit(e, state, setState, props, login)}>
          <p>Login</p>
        </button> */}

        {!state.verify && (
          <button className="loginButton" onClick={(e) => handleLoginSubmit(e, state, setState, props, login)}>
            <p>Login</p>
          </button>
        )}
        {state.verify && (
          <button className="loginButton" onClick={(e) => CheckOtpEmail(e, state, setState, props, login)}>
            <p>Verify</p>
          </button>
        )}
      </div>
      {state.isLoading && <LoadingIcon type={2} />}
    </div>
  );
};

export default LoginForm;