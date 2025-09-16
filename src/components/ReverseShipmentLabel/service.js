import { client } from "../../config/graphql.configuration"
import { getAllPackages, getAllShipmentLabelWithWithOrderNo, getAllShipmentProviderEnabled, getAllWareHouse, reverseShipmentCreation } from "./graphql"


export default class ShipmentLabelService {
   

    getAllShipmentLabelWithWithOrderNo(orderNo) {
        return client.query({
            query: getAllShipmentLabelWithWithOrderNo,
            variables: {
                orderNo: orderNo
            },
            fetchPolicy: 'network-only'
        })
    }
    getAllPackages() {
        return client.query({
            query: getAllPackages,
            fetchPolicy: 'network-only'
        })
    }
    getAllWareHouse() {
        return client.query({
            query: getAllWareHouse,
            fetchPolicy: 'network-only'
        })
    }
    getAllShipmentProviderEnabled() {
        return client.query({
            query: getAllShipmentProviderEnabled,
            fetchPolicy: 'network-only'
        })
    }
    reverseShipmentCreation(input) {
        return client.mutate({
            mutation: reverseShipmentCreation,
            variables: {
                input: input
            }
        })
    }
}