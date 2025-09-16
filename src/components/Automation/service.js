import { client } from "../../config/graphql.configuration"
import { createAutomation, getAllAutomationWithSearchPagination, getAllLocation, getAutomation, removeAutomation, updateAutomation, updateAutomationStatus } from "./graphql"


export default class AutomationService {
   
    createAutomation(input) {
        return client.mutate({
            mutation: createAutomation,
            variables: {
                input: input
            }
        })
    }
    getAllAutomationWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllAutomationWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }

    getAutomation(id) {
        return client.query({
            query: getAutomation,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }
    getAllLocation() {
        return client.query({
            query: getAllLocation,
            fetchPolicy: 'network-only'
        })
    }
    removeAutomation(id) {
        return client.mutate({
            mutation: removeAutomation,
            variables: {
                id: id
            }
        })
    }

    updateAutomation(id,input) {
        return client.mutate({
            mutation: updateAutomation,
            variables: {
                id: id,
                input:input
            }
        })
    }

    updateAutomationStatus(id,status) {
        return client.mutate({
            mutation: updateAutomationStatus,
            variables: {
                id: id,
                status:status
            }
        })
    }
}