import { createIntegration, disconnectIntegrateMobileAppConfiguration, getAllIntegration, getSingleIntegrations, integrateMobileAppConfiguration, updateIntegrationStatus } from "./graphql"
import { client } from "../../config/graphql.configuration"

export default class IntegrationService {

    integrateMobileAppConfiguration(input) {
        return client.mutate({
            mutation: integrateMobileAppConfiguration,
            variables: {
                input: input
            }
        })
    }

    disconnectIntegrateMobileAppConfiguration(input) {
        return client.mutate({
            mutation: disconnectIntegrateMobileAppConfiguration,
            variables: {
                input: input
            }
        })
    }

    getAllIntegration() {
        return client.query({
            query: getAllIntegration,
            fetchPolicy: 'network-only'
        })
    }
    getSingleIntegrations() {
        return client.query({
            query: getSingleIntegrations,
            fetchPolicy: 'network-only'
        })
    }
    createIntegration(input) {
        return client.mutate({
            mutation: createIntegration,
            variables: {
                input: input
            }
        })
    }
    updateIntegrationStatus(input) {
        return client.mutate({
            mutation: updateIntegrationStatus,
            variables: {
                input: input
            }
        })
    }


}