import ReverseShipmentService from './service'

export async function createReverseShipment(input,setState)   {
    const service = new ReverseShipmentService()
    service.createReverseShipment(input)
        .then(da => {
            let data = da?.data?.createReverseShipment
            getSingleReverseShipment(setState)
        })
}


export const getSingleReverseShipment = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReverseShipmentService();
    service.getSingleReverseShipment().then(res => {
        let data = res?.data?.getSingleReverseShipment
        if(data){
    
        setState((prev) => ({
            ...prev,
            _id: data?._id,
            enableFatFees: data?.enableFatFees,
            enableshipmentCost: data?.enableshipmentCost,
            enableReturnFees: data?.enableReturnFees,
            enableExchangeFees: data?.enableExchangeFees,
            returnCharge: data?.returnCharge,
            exchangeCharge: data?.exchangeCharge,
            returnType: data?.returnType,
            exchangeType: data?.exchangeType,
            enableFirstTimeFree: data?.enableFirstTimeFree,
            isLoading: false


        }));
    }
    } )
}


