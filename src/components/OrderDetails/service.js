import { client } from "../../config/graphql.configuration"
import { getAllOrderDetailsWithSearchPagination, getSingleOrderDetailsV2, returnRejectOrderStatus, updateAWBTrackingNumber, updateMarkasClosedStatus, updateMarkASReceived } from "./graphql"


export default class OrderDetailsService {
   
  
    getAllOrderDetailsWithSearchPagination(pageNo,limit,searchText,orderStatus) {
        return client.query({
            query: getAllOrderDetailsWithSearchPagination,
            variables: {
                pageNo: pageNo,
                limit: limit,
                searchText:searchText,
                orderStatus:orderStatus
                
            },
            fetchPolicy: 'network-only'
        })
    }
    getSingleOrderDetailsV2(id) {
        return client.query({
            query: getSingleOrderDetailsV2,
            variables: {
                id: id,
            },
            fetchPolicy: 'network-only'
        })
    }
    returnRejectOrderStatus(id,input) {
        return client.mutate({
            mutation: returnRejectOrderStatus,
            variables: {
                id: id,
                input:input
            }
        })
    }

    updateAWBTrackingNumber(id,shipmentProviderId,awb) {
        return client.mutate({
            mutation: updateAWBTrackingNumber,
            variables: {
                shipmentProviderId: shipmentProviderId,
                awb:awb,
                id:id
            }
        })
    }
    updateMarkASReceived(id,markAsReceived) {
        return client.mutate({
            mutation: updateMarkASReceived,
            variables: {
                id: id,
                markAsReceived:markAsReceived
            }
        })
    }
    updateMarkasClosedStatus(id,markAsClose) {
        return client.mutate({
            mutation: updateMarkasClosedStatus,
            variables: {
                id: id,
                markAsClose:markAsClose
            }
        })
    }
}