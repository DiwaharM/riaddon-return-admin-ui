import { client } from "../../config/graphql.configuration"
import { getAllCountsOrderStatus, getRecentlyActivityNotes } from "./graphql"


export default class DashBoardService {
   
  
    getAllCountsOrderStatus() {
        return client.query({
            query: getAllCountsOrderStatus,
            fetchPolicy: 'network-only'
        })
    }
    getRecentlyActivityNotes() {
        return client.query({
            query: getRecentlyActivityNotes,
            fetchPolicy: 'network-only'
        })
    }
}