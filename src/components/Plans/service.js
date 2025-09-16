import { client } from "../../config/graphql.configuration"
import { appSubscriptionCreate, createSubscription, getAllEnabledSubscription, getAllSubscription, getAppSubscriptionCreate, getRecurringApplicationCharge, getRecurringPlanDetails, getSubscription, updateSubscription } from "./plans.graphql"


export default class PlanService {
   
    createSubscription(input) {
        return client.mutate({
            mutation: createSubscription,
            variables: {
                input: input
            }
        })
    }

    updateSubscription(input,id) {
        return client.mutate({
            mutation: updateSubscription,
            variables: {
                input: input,
                id:id
            }
        })
    }

    getAllEnabledSubscription() {
        return client.query({
            query: getAllEnabledSubscription,
           
            fetchPolicy: 'network-only'
        })
    }
    getSubscription() {
        return client.query({
            query: getSubscription,
           
            fetchPolicy: 'network-only'
        })
    }
    getAppSubscriptionCreate() {
        return client.query({
            query: getAppSubscriptionCreate,
            fetchPolicy: 'network-only'
        })
    }
    appSubscriptionCreate(id) {
        return client.mutate({
            mutation: appSubscriptionCreate,
            variables: {
                id: id
            }
        })
    }

    getAllSubscription() {
        return client.query({
            query: getAllSubscription,
           
            fetchPolicy: 'network-only'
        })
    }
    getRecurringPlanDetails() {
        return client.query({
            query: getRecurringPlanDetails,
           
            fetchPolicy: 'network-only'
        })
    }


    getRecurringApplicationCharge(chargeId) {
        return client.query({
            query: getRecurringApplicationCharge,
            variables: {
                chargeId: chargeId
            },
            fetchPolicy: 'network-only'
        })
    }
}