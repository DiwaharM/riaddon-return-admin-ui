import ConvertToExchangeService from "./service";


export const getSingleExchange = (setState) => {
    const service = new ConvertToExchangeService();
    service.getSingleExchange().then(res => {
        let data = res?.data?.getSingleExchange
        if (data) {
            setState((prev) => ({
                ...prev,
                _id: data?._id,
                status: data?.status,
                exchangePayMent: data?.exchangePayMent,
                exchangeOptions: data?.exchangeOptions,
                exchangeItemOutofStock: data?.exchangeItemOutofStock,
                exchangePercentage: data?.exchangePercentage,
                exchangnePrice: data?.exchangnePrice,
                exchangeCondition: data?.exchangeCondition


            }));
        }
    })
}

export async function getProductDataUsingProductIdsAdmin(id, setState) {

    const service = new ConvertToExchangeService();
    service.getProductDataUsingProductIdsAdmin(id).then(res => {
        let data = res?.data?.getProductDataUsingProductIdsAdmin
        setState((prev) => ({
            ...prev,
            productData: data,

        }));
    })
}

export async function getAllProductDataUsingProductTitle(productTitle, setState) {
    const service = new ConvertToExchangeService();
    service.getAllProductDataUsingProductTitle(productTitle).then(res => {
        let data = res?.data?.getAllProductDataUsingProductTitle
        setState((prev) => ({
            ...prev,
            productDetails: data,

        }));
    })
}

export const updateExchangeItemsReturnToExchange = (id, returnType, input, setState, getSingleOrder, getAllNotes, onClose) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ConvertToExchangeService();
    service.updateExchangeItemsReturnToExchange(id, returnType, input).then(res => {
        let data = res?.data?.updateExchangeItemsReturnToExchange
        onClose()
        getSingleOrder()
        getAllNotes()
        setState((prev) => ({ ...prev, isLoading: false }))

    })
}
export const createSelectedPriceConvertReturnToExchange = (id, itemValue, priceDifference, onClose) => {
    const service = new ConvertToExchangeService();
    service.createSelectedPriceConvertReturnToExchange(id, itemValue, priceDifference).then(res => {
        let data = res?.data?.createSelectedPriceConvertReturnToExchange
        onClose()
    })
}
export const createExchangeOrder = (id, setState, getSingleOrder, onClose, getAllNotes) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ConvertToExchangeService();
    service.createExchangeOrder(id).then(res => {
        let data = res?.data?.createExchangeOrder
        setState((prev) => ({ ...prev, isLoading: false, showSuccessPopup: true, }))
        getSingleOrder()
        getAllNotes()
        // onClose()

    })
}

export const createExchangeOrderConvertReturnToExchange = (id, setState, getSingleOrder, onClose, getAllNotes) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ConvertToExchangeService();
    service.createExchangeOrderConvertReturnToExchange(id).then(res => {
        let data = res?.data?.createExchangeOrderConvertReturnToExchange
        onClose()
        getSingleOrder()
        getAllNotes()
        setState((prev) => ({ ...prev, isLoading: false, showSuccessPopup: false, }))

    })
}
export function addDataToSearch(productTitle, setState) {
    getAllProductDataUsingProductTitle(productTitle, setState)

}