import ShipmentService from "./service"

export function getAllShipmentProvider(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new ShipmentService()
    couponService.getAllShipmentProvider()
        .then(da => {
            let data = da?.data?.getAllShipmentProvider
            setState((prev) => ({ ...prev, shipmentData: data, isLoading: false }))
        })
}

export function getSingleShipmentProvider(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new ShipmentService()
    couponService.getSingleShipmentProvider()
        .then(da => {
            let data = da?.data?.getSingleShipmentProvider

            setState((prev) => ({ ...prev,
                clientName:data?.clientName,
                apiKey:data?.apiKey,
                name:data?.name,
                title:data?.title,
                logo:data?.logo,


                isLoading: false
            
                 }))
        })
}



export async function createShipmentProvider(input,setState,getAllShipmentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentService()
    service.createShipmentProvider(input)
        .then(da => {
            let data = da?.data?.createShipmentProvider
            getAllShipmentProvider()
            setState((prev) => ({ ...prev, isLoading: false }))


        })
}
export async function updateShipmentProviderStatus(status,setState,getAllShipmentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentService()
    service.updateShipmentProviderStatus(status)
        .then(da => {
            let data = da?.data?.updateShipmentProviderStatus
            getAllShipmentProvider()
            setState((prev) => ({ ...prev, isLoading: false }))

        })
}
export async function updateShipmentProvider(id,input,setState,getAllShipmentProvider)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentService()
    service.updateShipmentProvider(id,input)
        .then(da => {
            let data = da?.data?.updateShipmentProvider
            setState((prev) => ({ ...prev, isLoading: false }))
            getAllShipmentProvider()

        })
}