import LoginService from "./login-page.service";


export function handleInputChange(e, state, setState) {
    let { name, value } = e.target
    let formValue = state?.formValue
    let errorField = state?.errorField
    formValue[name] = value
    if (value) errorField[name] = false
    else errorField[name] = true
    setState((prev) => ({ ...prev, formValue: formValue, errorField: errorField }))
}

export const handleLoginSubmit = async (event, state, setState, props, setLogin) => {
    event.preventDefault()
    let isError = checkFormValidation(state, setState)
    if (!isError) {
        const loginService = new LoginService();
        setState((prev) => ({ ...prev, isLoading: true }))
        const data = await loginService.loginUserAccount(state.client, state.formValue);
        if (data) {
            let login = data.data?.loginUserAccount
            if (!login.error) {
                if (login?.verify) {
                    setState((prev) => ({
                        ...prev, loginError: '', loginSuccess: login?.message,
                        isLoading: false, login: login.message, verify: login.verify, id: login?._id
                    }))
                } else {
                    setState((prev) => ({ ...prev, isLoading: false }))
                    setLogin();
                }
                // setState((prev) => ({ ...prev, loginError: '', login: login.message }))
                // setLogin();
            } else {
                setState((prev) => ({ ...prev, loginError: login.message, isLoading: false }))

            }
        }
    }
}
export function CheckOtpEmail(event, state, setState, props, setLogin) {
    event.preventDefault()
    let isError = checkOtpValidation(state, setState)
    if (!isError) {
        let formValue = state?.formValue
        const service = new LoginService()
        setState((prev) => ({ ...prev, isLoading: true }))
        service.CheckOtpEmail(state?.client, formValue.emailId, 1, 1, formValue.otp)
            .then(da => {
                let data = da?.data?.CheckOtpEmail
                if (data?.error == false) {
                    setState((prev) => ({ ...prev, loginError: '', loginSuccess: data.message, isLoading: false }))
                    setLogin();
                } else {
                    setState((prev) => ({ ...prev, loginError: (data.message || 'Something went wrong'), loginSuccess: '', isLoading: false }))
                }
            })
    }
}

export function resendOtp(state, setState) {
    const service = new LoginService()
    setState((prev) => ({ ...prev, isLoading: true }))
    service.resendOtp(state?.client, state?.id)
        .then(da => {
            let data = da?.data?.resendOtpUser
            if (data?.error == false) {
                setState((prev) => ({ ...prev, loginError: '', loginSuccess: data.message, isLoading: false }))
            } else {
                setState((prev) => ({ ...prev, loginError: (data.message || 'Something went wrong'), loginSuccess: '', isLoading: false }))
            }
        })
}

function checkFormValidation(state, setState) {
    let formValue = state?.formValue
    let errorField = state?.errorField
    const validateEmail = (input) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(input);
    };
    let isError = false;
    if (!validateEmail(formValue?.emailId) == true) {
        errorField['emailId'] = true
        isError = true
    }
    if (!formValue?.password) {
        errorField['password'] = true
        isError = true
    }
    if (formValue?.emailId && formValue?.password) {
        errorField['emailId'] = false
        errorField['password'] = false
        isError = false
    }
    setState((prev) => ({ ...prev, errorField: errorField }))
    return isError
}

function checkOtpValidation(state, setState) {
    let formValue = state?.formValue
    let errorField = state?.errorField
    let isError = false;
    if (!formValue?.otp) {
        errorField['otp'] = true
        isError = true
    }
    if (formValue?.otp) {
        errorField['otp'] = false
        isError = false
    }
    setState((prev) => ({ ...prev, errorField: errorField }))
    return isError
}