import { createSearchParams } from 'react-router-dom';
import ViewAllService from './service'



export function getShopDetails(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ViewAllService()
    service.getShopDetails()
        .then(da => {
            let data = da?.data?.getShopDetails
            setState((prev) => ({
                ...prev,
                shopId: data?.shopId,
                shop:data?.shop,
                name:data?.name,
                status:data?.status,
                isLoading: false,

               
    
            }));
        })
}
export function appSubscriptionCancel() {
    const service = new ViewAllService()
    service.appSubscriptionCancel()
        .then(da => {
            let data = da?.data?.appSubscriptionCancel
            window.location.href = "/account";
        })
}



export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/sizechart`, search: `?${createSearchParams(search)}` })
}