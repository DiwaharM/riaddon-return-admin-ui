import LoginService from "../../service/login.service"

export function login(client,input, navigate) {
    console.log(input,"loinput.......")
    const service = new LoginService()
    service.login(client,input)
        .then(da => {
            let data = da?.data?.login
            if (data?.error === false && data?.redirectUrl) {
                window.location.href = data.redirectUrl;
            } 
            if (!data?.error && !data?.redirectUrl) navigate('/plans')
        })
}
export function install(client,input, navigate) {
    console.log(input)
    const service = new LoginService()
    service.install(client,input)
        .then(da => {
            let data = da?.data?.install
            if (data?.error === false && data?.redirectUrl) {
                window.location.href = data.redirectUrl;
            }
            if (!data?.error && !data?.redirectUrl) navigate('/plans')
        })
}