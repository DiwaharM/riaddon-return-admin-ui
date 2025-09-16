import { client } from "../../config/graphql.configuration"
import { getAllEmailTemplateWithSearchPagination, getEmailTemplate, getShopDetailsWithEmailId, updateEmailId, updateEmailTemplate, updateEmailTemplateUpdateStatus } from "./graphql"


export default class EmailTemplateService {
   

    getAllEmailTemplateWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllEmailTemplateWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }
    getShopDetailsWithEmailId() {
        return client.query({
            query: getShopDetailsWithEmailId,
            fetchPolicy: 'network-only'
        })
    }

    updateEmailId(emailId) {
        return client.mutate({
            mutation: updateEmailId,
            variables: {
                emailId: emailId
            
                
            },
            fetchPolicy: 'network-only'
        })
    }
    getEmailTemplate(id) {
        return client.query({
            query: getEmailTemplate,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }


    updateEmailTemplate(id,input) {
        return client.mutate({
            mutation: updateEmailTemplate,
            variables: {
                id: id,
                input:input
            }
        })
    }
    updateEmailTemplateUpdateStatus(id,status) {
        return client.mutate({
            mutation: updateEmailTemplateUpdateStatus,
            variables: {
                id: id,
                status:status
            }
        })
    }
}