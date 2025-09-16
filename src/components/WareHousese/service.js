import { client } from "../../config/graphql.configuration"
import { createWareHouse, getAllWareHouseWithSearchPagination, getWareHouse, removeWareHouse, updateWareHouse} from "./graphql"


export default class WareHouseService {
   
    createWareHouse(input) {
        return client.mutate({
            mutation: createWareHouse,
            variables: {
                input: input
            }
        })
    }
    getAllWareHouseWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllWareHouseWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }



    removeWareHouse(id) {
        return client.mutate({
            mutation: removeWareHouse,
            variables: {
                id: id
            }
        })
    }
    getWareHouse(id) {
        return client.query({
            query: getWareHouse,
            variables: {
                id: id
            },
            fetchPolicy: 'network-only'

        })
    }

    updateWareHouse(id,input) {
        return client.mutate({
            mutation: updateWareHouse,
            variables: {
                id: id,
                input:input
            }
        })
    }

}