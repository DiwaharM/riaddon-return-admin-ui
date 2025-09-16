import { client } from "../../config/graphql.configuration";
import { appSubscriptionCancel, getShopDetails } from "./graphql";



export default class ViewAllService {
   
    
    getShopDetails() {
        return client.query({
            query: getShopDetails,
            fetchPolicy: 'network-only'
        })
    }

    appSubscriptionCancel() {
        return client.query({
            query: appSubscriptionCancel,
            fetchPolicy: 'network-only'
        })
    }

    
}