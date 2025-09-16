import PaymentService from "./service"

export function getAllPaymentProvider(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new PaymentService()
    couponService.getAllPaymentProvider()
        .then(da => {
            let data = da?.data?.getAllPaymentProvider
            setState((prev) => ({ ...prev, paymentProviderData: data, isLoading: false }))
        })
}

export function getSinglePaymentProvider(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new PaymentService()
    couponService.getSinglePaymentProvider()
        .then(da => {
            let data = da?.data?.getSinglePaymentProvider

            setState((prev) => ({ ...prev,
                key:data?.key,
                secert:data?.secert,
                provider:data?.provider,
                title:data?.title,
                isLoading: false
            
                 }))
        })
}



export async function createPaymentProvider(input,setState,getSinglePaymentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PaymentService()
    service.createPaymentProvider(input)
        .then(da => {
            let data = da?.data?.createPaymentProvider
            getSinglePaymentProvider()
            setState((prev) => ({ ...prev, isLoading: false, isPopupOpen: false, }))


        })
}
export async function updatePaymentProviderStatus(status,setState,getSinglePaymentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PaymentService()
    service.updatePaymentProviderStatus(status)
        .then(da => {
            let data = da?.data?.updatePaymentProviderStatus
            getSinglePaymentProvider()
            setState((prev) => ({ ...prev, isLoading: false }))

        })
}
export async function updatePaymentProvider(id,input,setState,getSinglePaymentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PaymentService()
    service.updatePaymentProvider(id,input)
        .then(da => {
            let data = da?.data?.updatePaymentProvider
            setState((prev) => ({ ...prev, isLoading: false }))
            getSinglePaymentProvider()

        })
}