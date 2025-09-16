import { createSearchParams } from 'react-router-dom'
import ReturnReasonService from './service'

export async function createReturnReason(input,setState)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReturnReasonService()
    service.createReturnReason(input)
        .then(da => {
            let data = da?.data?.createReturnReason
            setState((prev) => ({ ...prev, isLoading: false }))

        })
}



export async function getAllReturnReasonWithSearchPagination(pageNo,limit, setState,searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReturnReasonService()
    service.getAllReturnReasonWithSearchPagination(pageNo,limit,searchText)
        .then(da => {
            let result = da?.data?.getAllReturnReasonWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}

export async function getAllReturnReasonWithoutCondition(setState,reasonType) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReturnReasonService()
    service.getAllReturnReasonWithoutCondition(reasonType)
        .then(da => {
            let result = da?.data?.getAllReturnReasonWithoutCondition;
            setState(prev => ({
                ...prev,
                reasondata: result,
                isLoading: false
            }));
        })
}

export const getReturnReasonAdmin = (id,setState) => {
    setState((prev) => ({...prev,isLoading:true}));

    const service = new ReturnReasonService();
    service.getReturnReasonAdmin(id).then(res => {
        let data = res?.data?.getReturnReasonAdmin
        if (data) {
            setState((prev) => ({
                ...prev,
                _id: data?._id,
                id: data?.id,
                status: data?.status,
                type: data?.type,
                reasonTitle: data?.reasonTitle,
                allowReturn: data?.allowReturn,
                allowExchange:data?.allowExchange,
                collectionOptional:data?.collectionOptional,
                collectionPictures:data?.collectionPictures,
                conditions:data?.condition,
                reasonLabel:data?.reasonLabel,
                isLoading:false

            }));
        }
    })
}


export async function updateAllowExchange(id,allowExchange,pageNo,limit, setState,searchText)   {
    const service = new ReturnReasonService()
    service.updateAllowExchange(id,allowExchange)
        .then(da => {
            let data = da?.data?.updateAllowExchange

            getAllReturnReasonWithSearchPagination(pageNo,limit,setState,searchText)

        })
}


export async function updateAllowReturn(id,allowReturn,pageNo,limit, setState,searchText)   {
    const service = new ReturnReasonService()
    service.updateAllowReturn(id,allowReturn)
        .then(da => {
            let data = da?.data?.updateAllowReturn
            getAllReturnReasonWithSearchPagination(pageNo,limit,setState,searchText)

        })
}
export async function updateCollectPicture(id,collectionPictures,pageNo,limit, setState,searchText)   {
    const service = new ReturnReasonService()
    service.updateCollectPicture(id,collectionPictures)
        .then(da => {
            let data = da?.data?.updateCollectPicture
            getAllReturnReasonWithSearchPagination(pageNo,limit,setState,searchText)

        })
}
export async function removeReturnReason(id,pageNo,limit, setState,searchText)   {
    const service = new ReturnReasonService()
    service.removeReturnReason(id)
        .then(da => {
            let data = da?.data?.removeReturnReason
            getAllReturnReasonWithSearchPagination(pageNo,limit,setState,searchText)

        })
}

export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/returnreasons`, search: `?${createSearchParams(search)}` })
}