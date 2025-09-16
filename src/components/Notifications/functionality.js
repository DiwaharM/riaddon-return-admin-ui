import { createSearchParams } from 'react-router-dom'
import EmailTemplateService from './service'


export async function getAllEmailTemplateWithSearchPagination(pageNo,limit, setState,searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new EmailTemplateService()
    service.getAllEmailTemplateWithSearchPagination(pageNo,limit,searchText)
        .then(da => {
            let result = da?.data?.getAllEmailTemplateWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}

export async function getShopDetailsWithEmailId(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new EmailTemplateService()
    service.getShopDetailsWithEmailId()
        .then(da => {
            let result = da?.data?.getShopDetailsWithEmailId;

            setState(prev => ({
                ...prev,
                emailId: result?.emailId || "siva@gmail.com",
                isLoading: false
            }));
        })
}



export async function updateEmailId(emailId,pageNo,limit,setState,searchText)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new EmailTemplateService()
    service.updateEmailId(emailId)
        .then(da => {
            let data = da?.data?.updateEmailId
            getAllEmailTemplateWithSearchPagination(pageNo,limit, setState,searchText)
            setState(prev => ({
                ...prev,
                isLoading: false,
                isEditing:false
            }));
        })
}



export async function updateEmailTemplateUpdateStatus(id,status,pageNo,limit,setState,searchText)   {
    const service = new EmailTemplateService()
    service.updateEmailTemplateUpdateStatus(id,status)
        .then(da => {
            let data = da?.data?.updateEmailTemplateUpdateStatus
            getAllEmailTemplateWithSearchPagination(pageNo,limit, setState,searchText)
           
        })
}



export async function updateEmailTemplate(id,input,setState)   {
    const service = new EmailTemplateService()
    service.updateEmailTemplate(id,input)
        .then(da => {
            let data = da?.data?.updateEmailTemplate
           
            getEmailTemplate(id,setState)
        })
}

export const getEmailTemplate = (id,setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new EmailTemplateService();
    service.getEmailTemplate(id).then(res => {
        let data = res?.data?.getEmailTemplate
        if(data){
    
        setState((prev) => ({
            ...prev,
            _id: data?._id,
            event:data?.event,
            description:data?.description,
            status:data?.status,
            subject:data?.subject,
            cc:data?.cc,
            bcc:data?.bcc,
            message:data?.message,
            originalData:data,
            isLoading: false,
            emailData:true,
        }));
    }
    } )
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/notifications`, search: `?${createSearchParams(search)}` })
}