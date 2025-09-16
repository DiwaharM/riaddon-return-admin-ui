import IntegrationService from "./service"

export function getAllIntegration(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new IntegrationService()
    couponService.getAllIntegration()
        .then(da => {
            let data = da?.data?.getAllIntegration
            setState((prev) => ({ ...prev, integrationData: data || [], isLoading: false }))
        })
}
export function disconnectIntegrateMobileAppConfiguration(state, setState, input, openSnackBar) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new IntegrationService()
    couponService.disconnectIntegrateMobileAppConfiguration(state?.client, input)
        .then(da => {
            let data = da?.data?.disconnectIntegrateMobileAppConfiguration
            setState((prev) => ({ ...prev, isLoading: false }))
            if (data?.error == false) {
                openSnackBar(data?.message)
                getAllIntegration(state, setState)
            }
        })
}
export function integrateMobileAppConfiguration(state, setState, input, openSnackBar) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new IntegrationService()
    couponService.integrateMobileAppConfiguration(state?.client, input)
        .then(da => {
            let data = da?.data?.integrateMobileAppConfiguration
            setState((prev) => ({ ...prev, isLoading: false }))
            if (data?.error == false) {
                openSnackBar(data?.message)
                getAllIntegration(state, setState)
            }
        })
}

export function updateConnection(connectionStatus, data, state, setState, openSnackBar) {
    const input = {
        // code: '92a3c64a-6d54-4a9b-bea4-18ccea79adf3',
        // shopName: 'ri-mobile-app-builder-testing.myshopify.com'
        shopName: data?.name
    }
    if (connectionStatus) {
        disconnectIntegrateMobileAppConfiguration(state, setState, input, openSnackBar)
    } else {
        integrateMobileAppConfiguration(state, setState, input, openSnackBar)
    }

}
export async function createIntegration(input, setState, getAllIntegration) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new IntegrationService()
    service.createIntegration(input)
        .then(da => {
            let data = da?.data?.createIntegration
            setState((prev) => ({ ...prev, isLoading: false }))
            getAllIntegration()



        })
}
export async function updateIntegrationStatus(input, setState, getAllIntegration) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new IntegrationService()
    service.updateIntegrationStatus(input)
        .then(da => {
            let data = da?.data?.updateIntegrationStatus
            setState((prev) => ({ ...prev, isLoading: false }))
            getAllIntegration()

        })
}
export async function getSingleIntegrations(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new IntegrationService()
    service.getSingleIntegrations()
        .then(da => {
            let data = da?.data?.getSingleIntegrations
            setState((prev) => ({
                ...prev,
                clientId: data?.clientId,
                connector: data?.connector,
                status: data?.status,
                isLoading: false
            }))

        })
}