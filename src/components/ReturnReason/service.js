import { client } from "../../config/graphql.configuration"
import { createReturnReason, getAllReturnReasonWithoutCondition, getAllReturnReasonWithSearchPagination, getReturnReasonAdmin, removeReturnReason, updateAllowExchange, updateAllowReturn, updateCollectPicture } from "./graphql"


export default class ReturnReasonService {
   
    createReturnReason(input) {
        return client.mutate({
            mutation: createReturnReason,
            variables: {
                input: input
            }
        })
    }
    getAllReturnReasonWithSearchPagination(pageNo,limit,searchText) {
        return client.query({
            query: getAllReturnReasonWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText
                
            },
            fetchPolicy: 'network-only'
        })
    }
    getAllReturnReasonWithoutCondition(reasonType) {
        return client.query({
            query: getAllReturnReasonWithoutCondition,
            variables: {
                reasonType: reasonType,
            
            },
            fetchPolicy: 'network-only'
        })
    }
    getReturnReasonAdmin(id) {
        return client.query({
            query: getReturnReasonAdmin,
            variables: {
                id: id,
            
            },
            fetchPolicy: 'network-only'
        })
    }
    updateAllowReturn(id,allowReturn) {
        return client.mutate({
            mutation: updateAllowReturn,
            variables: {
                id: id,
                allowReturn:allowReturn
            }
        })
    }
    updateCollectPicture(id,collectionPictures) {
        return client.mutate({
            mutation: updateCollectPicture,
            variables: {
                id: id,
                collectionPictures:collectionPictures
            }
        })
    }
    updateAllowExchange(id,allowExchange) {
        return client.mutate({
            mutation: updateAllowExchange,
            variables: {
                id: id,
                allowExchange:allowExchange
            }
        })
    }

    removeReturnReason(id) {
        return client.mutate({
            mutation: removeReturnReason,
            variables: {
                id: id
            }
        })
    }

}