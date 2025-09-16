import { client } from "../../config/graphql.configuration"
import { createReverseShipment, getSingleReverseShipment } from "./graphql"


export default class ReverseShipmentService {
   
    createReverseShipment(input) {
        return client.mutate({
            mutation: createReverseShipment,
            variables: {
                input: input
            }
        })
    }

    getSingleReverseShipment() {
        return client.query({
            query: getSingleReverseShipment,
            fetchPolicy: 'network-only'
        })
    }
}