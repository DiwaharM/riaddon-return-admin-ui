import { createSearchParams } from 'react-router-dom'
import ReturnPolicyService from './service'

export async function createReturnPolicy(input,setState)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReturnPolicyService()
    service.createReturnPolicy(input)
        .then(da => {
            let data = da?.data?.createReturnPolicy
            console.log("data",data)
            setState((prev) => ({ ...prev, isLoading: false }))
        
        })
}



export async function getAllReturnPolicyWithSearchPagination(pageNo,limit, setState,searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ReturnPolicyService()
    service.getAllReturnPolicyWithSearchPagination(pageNo,limit,searchText)
        .then(da => {
            let result = da?.data?.getAllReturnPolicyWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}





export async function updateReturnPolicy(id,input,setState)   {
    const service = new ReturnPolicyService()
    service.updateReturnPolicy(id,input)
        .then(da => {
            let data = da?.data?.updateReturnPolicy
            getReturnPolicy(id,setState)
        })
}
export async function updateReturnPolicyStatus(id,status,pageNo,limit,setState,searchText)   {
    const service = new ReturnPolicyService()
    service.updateReturnPolicyStatus(id,status)
        .then(da => {
            let data = da?.data?.updateReturnPolicyStatus
            getAllReturnPolicyWithSearchPagination(pageNo,limit,setState,searchText)

        })
}
export async function removeReturnPolicy(id,pageNo,limit, setState,searchText)   {
    const service = new ReturnPolicyService()
    service.removeReturnPolicy(id)
        .then(da => {
            let data = da?.data?.removeReturnPolicy
            getAllReturnPolicyWithSearchPagination(pageNo,limit,setState,searchText)

        })
}

export const getReturnPolicy = (id,setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ReturnPolicyService();
    service.getReturnPolicy(id).then(res => {
        let data = res?.data?.getReturnPolicy

        
        if(data){
    
        setState((prev) => ({
            ...prev,
            _id: data?._id,
            name : data?.name,
            // action : data?.action,
            // refund : data?.refund,
            condition : data?.condition,
            status : data?.status,
            isLoading: false,
            returnNotAllowed:checkAction('returnNotAllowed',data?.action,),
            exchangeNotAllowed:checkAction('exchangeNotAllowed',data?.action),
            refund: data?.refund?.includes("Original Payment Method") ? true : false

        }));

      

    }
    } )
}

function checkAction(action,type) {
    switch(action) {
        case 'returnNotAllowed':
          return (type === "Return Not Allowed" || type === "Not Allowed") ? true : false; 
        case 'exchangeNotAllowed':
            return (type === "Exchange Not Allowed" || type === "Not Allowed") ? true : false;   
        default:
            return false;
    }
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/policies`, search: `?${createSearchParams(search)}` })
}