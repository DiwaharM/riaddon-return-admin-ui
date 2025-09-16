import { client } from "../../config/graphql.configuration"
import { createPackages, getAllPackagesWithSearchPagination, getPackages, removePackages, updatePackages } from "./graphql"


export default class PackagesService {
   
    createPackages(input) {
        return client.mutate({
            mutation: createPackages,
            variables: {
                input: input
            }
        })
    }
    getAllPackagesWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllPackagesWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }

    getPackages(id) {
        return client.query({
            query: getPackages,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }

    removePackages(id) {
        return client.mutate({
            mutation: removePackages,
            variables: {
                id: id
            }
        })
    }

    updatePackages(id,input) {
        return client.mutate({
            mutation: updatePackages,
            variables: {
                id: id,
                input:input
            }
        })
    }

}