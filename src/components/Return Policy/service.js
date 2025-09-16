import { client } from "../../config/graphql.configuration"
import { createReturnPolicy, getAllReturnPolicyWithSearchPagination, getReturnPolicy, removeReturnPolicy, updateReturnPolicy, updateReturnPolicyStatus } from "./graphql"


export default class ReturnPolicyService {
   
    createReturnPolicy(input) {
        return client.mutate({
            mutation: createReturnPolicy,
            variables: {
                input: input
            }
        })
    }
    getAllReturnPolicyWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllReturnPolicyWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }

    updateReturnPolicyStatus(id,status) {
        return client.mutate({
            mutation: updateReturnPolicyStatus,
            variables: {
                id: id,
                status:status
            }
        })
    }
    updateReturnPolicy(id,input) {
        return client.mutate({
            mutation: updateReturnPolicy,
            variables: {
                id: id,
                input:input
            }
        })
    }
    

    removeReturnPolicy(id) {
        return client.mutate({
            mutation: removeReturnPolicy,
            variables: {
                id: id
            }
        })
    }

    getReturnPolicy(id) {
        return client.query({
            query: getReturnPolicy,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }

}