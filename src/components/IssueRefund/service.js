import { client } from "../../config/graphql.configuration"
import { createPayoutLinksUsingContactDetails, getAllEnabledPaymentProvider, refundCalculate, refundCreate } from "./graphql"


export default class IssueRefundService {
   
  
    createPayoutLinksUsingContactDetails(orderId,providerId,input) {
        return client.mutate({
            mutation: createPayoutLinksUsingContactDetails,
            variables: {
                orderId: orderId,
                providerId:providerId,
                input:input
            }
        })
    }
    refundCalculate(id) {
        return client.query({
            query: refundCalculate,
            variables: {
                id: id,
            },
            fetchPolicy: 'network-only'
        })
    }
    refundCreate(id,input) {
        return client.query({
            query: refundCreate,
            variables: {
                id: id,
                input,input
            },
            fetchPolicy: 'network-only'
        })
    }
    getAllEnabledPaymentProvider() {
        return client.query({
            query: getAllEnabledPaymentProvider,
            fetchPolicy: 'network-only'
        })
    }
}