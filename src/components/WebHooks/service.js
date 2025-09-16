import { client } from "../../config/graphql.configuration"
import { createWebHook, getAllWebHookWithSearchPagination, getSingleWebHook, removeWebHook, updateWebHook, updateWebHookStatus } from "./graphql"


export default class WebHookService {
   
    createWebHook(input) {
        return client.mutate({
            mutation: createWebHook,
            variables: {
                input: input
            }
        })
    }
    getAllWebHookWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllWebHookWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }

    getSingleWebHook(id) {
        return client.query({
            query: getSingleWebHook,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }

    removeWebHook(id) {
        return client.mutate({
            mutation: removeWebHook,
            variables: {
                id: id
            }
        })
    }

    updateWebHook(id,input) {
        return client.mutate({
            mutation: updateWebHook,
            variables: {
                id: id,
                input:input
            }
        })
    }

    updateWebHookStatus(id,status) {
        return client.mutate({
            mutation: updateWebHookStatus,
            variables: {
                id: id,
                status:status
            }
        })
    }

}