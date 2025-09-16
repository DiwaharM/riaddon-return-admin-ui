import { client } from "../../config/graphql.configuration"
import { createRefund, getSingleRefund } from "./graphql"


export default class RefundService {
   
    createRefund(input) {
        return client.mutate({
            mutation: createRefund,
            variables: {
                input: input
            }
        })
    }

    getSingleRefund() {
        return client.query({
            query: getSingleRefund,
            fetchPolicy: 'network-only'
        })
    }
}