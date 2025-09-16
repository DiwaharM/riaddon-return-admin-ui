import ShipmentLabelService from "./service";

export async function getAllShipmentLabelWithWithOrderNo(orderNo, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentLabelService()
    service.getAllShipmentLabelWithWithOrderNo(orderNo)
        .then(da => {
            let result = da?.data?.getAllShipmentLabelWithWithOrderNo;

            setState(prev => ({
                ...prev,
                orderDetails: result || [],
                isLoading: false

            }));
        })
}
export async function getAllPackages(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentLabelService()
    service.getAllPackages()
        .then(da => {
            let result = da?.data?.getAllPackages;

            setState(prev => ({
                ...prev,
                packageDetails: result || [],
                isLoading: false,

            }));
        })
}
export async function getAllWareHouse(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ShipmentLabelService()
    service.getAllWareHouse()
        .then(da => {
            let result = da?.data?.getAllWareHouse;

            setState(prev => ({
                ...prev,
                wareHouseDetails: result || [],
                isLoading: false,


            }));
        })
}

export function getAllShipmentProviderEnabled(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const couponService = new ShipmentLabelService()
    couponService.getAllShipmentProviderEnabled()
        .then(da => {
            let data = da?.data?.getAllShipmentProviderEnabled
            setState((prev) => ({ ...prev,
                 shipmentProviderDetails: data,
                //  selectedShimentProviderId:data[0]?._id || '',
                 isLoading: false }))
        })
}
export async function reverseShipmentCreation(input, setState, getAllNotes,getSingleOrder,onClose) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ShipmentLabelService()
    service.reverseShipmentCreation(input)
        .then(da => {
            let data = da?.data?.reverseShipmentCreation

            if(data?.awbStatus === false){
                // onClose()
                getSingleOrder()
                getAllNotes()
                setState((prev) => ({  ...prev,  popup:false,showSuccessPopup:true, isLoading: false, message:data?.message}))
               
            }else{
                // onClose()
                getSingleOrder()
                getAllNotes()
                setState((prev) => ({  ...prev,  popup:false,showSuccessPopup:true,  isLoading: false,message:data?.message}))
            }
        })
}
