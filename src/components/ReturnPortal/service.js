import { client } from "../../config/graphql.configuration"
import { createReturnPortal, getSingleReturnPortal, returnPortalReset } from "./graphql"


export default class ReturnPortalService {
   
    createReturnPortal(input) {
        return client.mutate({
            mutation: createReturnPortal,
            variables: {
                input: input
            }
        })
    }

    getSingleReturnPortal() {
        return client.query({
            query: getSingleReturnPortal,
            fetchPolicy: 'network-only'
        })
    }
    returnPortalReset() {
        return client.query({
            query: returnPortalReset,
            fetchPolicy: 'network-only'
        })
    }
}