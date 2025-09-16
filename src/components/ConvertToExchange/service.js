import { client } from "../../config/graphql.configuration"
import { createExchangeOrder, createExchangeOrderConvertReturnToExchange, createSelectedPrice, createSelectedPriceConvertReturnToExchange, getAllProductDataUsingProductTitle, getProductDataUsingProductIdsAdmin, getSingleExchange, updateExchangeItems, updateExchangeItemsReturnToExchange } from "./graphql"


export default class ConvertToExchangeService {
   


    getSingleExchange() {
        return client.query({
            query: getSingleExchange,
            fetchPolicy: 'network-only'
        })
    }
    getProductDataUsingProductIdsAdmin(id) {
        return client.query({
            query: getProductDataUsingProductIdsAdmin,
            variables: {
                id:id

            },
            fetchPolicy: 'network-only'
        })
    }
    getAllProductDataUsingProductTitle(productTitle) {
        return client.query({
            query: getAllProductDataUsingProductTitle,
            variables: {
                productTitle:productTitle

            },
            fetchPolicy: 'network-only'
        })
    }


    updateExchangeItemsReturnToExchange(id,returnType,input) {
        return client.mutate({
            mutation: updateExchangeItemsReturnToExchange,
            variables: {
                id:id,
                returnType:returnType,
                input:input
                
            }
        })
    }

    createSelectedPriceConvertReturnToExchange(id,itemValue,priceDifference) {
        return client.mutate({
            mutation: createSelectedPriceConvertReturnToExchange,
            variables: {
                id:id,
                itemValue:itemValue,
                priceDifference:priceDifference
                
            }
        })
    }
    createExchangeOrder(id) {
        return client.mutate({
            mutation: createExchangeOrder,
            variables: {
                id:id,
                
            }
        })
    }

    createExchangeOrderConvertReturnToExchange(id) {
        return client.mutate({
            mutation: createExchangeOrderConvertReturnToExchange,
            variables: {
                id:id,
                
            }
        })
    }
}