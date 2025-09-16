import { client } from "../../config/graphql.configuration"
import { createPaymentProvider, getAllPaymentProvider, getSinglePaymentProvider, updatePaymentProvider, updatePaymentProviderStatus } from "./graphql"

export default class PaymentService {



    getAllPaymentProvider() {
        return client.query({
            query: getAllPaymentProvider,
            fetchPolicy: 'network-only'
        })
    }
    getSinglePaymentProvider() {
        return client.query({
            query: getSinglePaymentProvider,
            fetchPolicy: 'network-only'
        })
    }
    createPaymentProvider(input) {
        return client.mutate({
            mutation: createPaymentProvider,
            variables: {
                input: input
            }
        })
    }
    updatePaymentProviderStatus(status) {
        return client.mutate({
            mutation: updatePaymentProviderStatus,
            variables: {
                status: status
            }
        })
    }

    updatePaymentProvider(id,input) {
        return client.mutate({
            mutation: updatePaymentProvider,
            variables: {
                id: id,
                input:input
            }
        })
    }
}