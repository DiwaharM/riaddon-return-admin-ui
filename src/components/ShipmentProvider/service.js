import { client } from "../../config/graphql.configuration"
import { createShipmentProvider, getAllShipmentProvider, getSingleShipmentProvider, updateShipmentProvider, updateShipmentProviderStatus } from "./graphql"

export default class ShipmentService {



    getAllShipmentProvider() {
        return client.query({
            query: getAllShipmentProvider,
            fetchPolicy: 'network-only'
        })
    }
    getSingleShipmentProvider() {
        return client.query({
            query: getSingleShipmentProvider,
            fetchPolicy: 'network-only'
        })
    }
    createShipmentProvider(input) {
        return client.mutate({
            mutation: createShipmentProvider,
            variables: {
                input: input
            }
        })
    }
    updateShipmentProviderStatus(status) {
        return client.mutate({
            mutation: updateShipmentProviderStatus,
            variables: {
                status: status
            }
        })
    }

    updateShipmentProvider(id,input) {
        return client.mutate({
            mutation: updateShipmentProvider,
            variables: {
                id: id,
                input:input
            }
        })
    }
}