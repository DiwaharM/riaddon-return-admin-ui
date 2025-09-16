import { client } from "../../config/graphql.configuration"
import { createExchange, getAllProductsWithSkuAndTitle, getSingleExchange } from "./graphql"


export default class ExchangeService {
   
    createExchange(input) {
        return client.mutate({
            mutation: createExchange,
            variables: {
                input: input
            }
        })
    }

    getSingleExchange() {
        return client.query({
            query: getSingleExchange,
            fetchPolicy: 'network-only'
        })
    }

    getAllProductsWithSkuAndTitle(searchText) {
        return client.query({
            query: getAllProductsWithSkuAndTitle,
            variables: {
                searchText: searchText
            },
            fetchPolicy: 'network-only'
        })
    }
}