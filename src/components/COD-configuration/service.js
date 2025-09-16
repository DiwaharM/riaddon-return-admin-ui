import { client } from "../../config/graphql.configuration"
import { createCOD, getSingleCOD } from "./graphql"


export default class CODService {
   
    createCOD(input) {
        return client.mutate({
            mutation: createCOD,
            variables: {
                input: input
            }
        })
    }

    getSingleCOD() {
        return client.query({
            query: getSingleCOD,
            fetchPolicy: 'network-only'
        })
    }
}