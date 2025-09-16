import { createSearchParams } from 'react-router-dom'
import WebHookService from './service'

export async function createWebHook(input,setState)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new WebHookService()
    service.createWebHook(input)
        .then(da => {
            let data = da?.data?.createWebHook
    
            setState((prev) => ({ ...prev,
            showSuccessPopup: true,
                isLoading: false }))

        })
}



export async function getAllWebHookWithSearchPagination(pageNo,limit, setState,searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new WebHookService()
    service.getAllWebHookWithSearchPagination(pageNo,limit,searchText)
        .then(da => {
            let result = da?.data?.getAllWebHookWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}





export async function updateWebHook(id,input,setState)   {
    const service = new WebHookService()
    service.updateWebHook(id,input)
        .then(da => {
            let data = da?.data?.updateWebHook
            getSingleWebHook(id,setState)
            setState((prev) => ({ ...prev, isLoading: false,
                showSuccessPopup: true }))
        })
}
export async function updateWebHookStatus(id,status,pageNo,limit, setState,searchText)   {
    const service = new WebHookService()
    service.updateWebHookStatus(id,status)
        .then(da => {
            let data = da?.data?.updateWebHookStatus
            getAllWebHookWithSearchPagination(pageNo,limit,setState,searchText)

        })
}

export async function removeWebHook(id,pageNo,limit, setState,searchText)   {
    const service = new WebHookService()
    service.removeWebHook(id)
        .then(da => {
            let data = da?.data?.removeWebHook
            getAllWebHookWithSearchPagination(pageNo,limit,setState,searchText)

        })
}

export const getSingleWebHook = (id,setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new WebHookService();
    service.getSingleWebHook(id).then(res => {
        let data = res?.data?.getSingleWebHook
        if(data){
    
        setState((prev) => ({
            ...prev,
            _id: data?._id,
            name : data?.name,
            events : data?.events,
            payloadUrl : data?.payloadUrl,
            headerKey : data?.headerKey,
             headerValue : data?.headerValue,
            isLoading: false
        }));
    }
    } )
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/developer-tools`, search: `?${createSearchParams(search)}` })
}