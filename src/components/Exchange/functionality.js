import ExchangeService from './service'

export async function createExchange(input, setState) {
    const service = new ExchangeService()
    service.createExchange(input)
        .then(da => {
            let data = da?.data?.createExchange
            // getSingleReturnPortal(setState)
        })
}


export const getSingleExchange = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ExchangeService();
    service.getSingleExchange().then(res => {
        let data = res?.data?.getSingleExchange
        if (data) {

            setState((prev) => ({
                ...prev,
                exchangeOptions: data?.exchangeOptions,
                exchangePayMent: data?.exchangePayMent,
                exchangeItemOutofStock: data?.exchangeItemOutofStock,
                exchangePercentage: data?.exchangePercentage,
                exchangnePrice: data?.exchangnePrice,
                exchangeCondition: data?.exchangeCondition,
                isLoading: false


            }));
        } else {
            setState((prev) => ({ ...prev, isLoading: false }))

        }
    })
}

export function addDataToSearch(searchText, setProductAndSku) {
    getAllProductsWithSkuAndTitle(searchText, setProductAndSku)

}

export const getAllProductsWithSkuAndTitle = (searchText, setProductAndSku) => {
    const service = new ExchangeService();
    service.getAllProductsWithSkuAndTitle(searchText).then(res => {
        setProductAndSku(res?.data?.getAllProductsWithSkuAndTitle || [] || '')



    })
}
