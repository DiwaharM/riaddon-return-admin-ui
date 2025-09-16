
import { client } from "../../config/graphql.configuration"
import { getSingleSetting, getSingleSettingsSizeChartWithClientId, updateSettingsDisplay} from "./settings.graphql"


export default class SettingsService {
   
    updateSettingsDisplay(input) {
        return client.mutate({
            mutation: updateSettingsDisplay,
            variables: {
                input: input
            }
        })
    }

    getSingleSettingsSizeChartWithClientId(client, clientId,input) {
        return client.query({
            query: getSingleSettingsSizeChartWithClientId,
            variables: {
                clientId: clientId,
                input: input
            },
            fetchPolicy: 'network-only'
        })
    }
    getSingleSetting() {
        return client.query({
            query: getSingleSetting,
           
            fetchPolicy: 'network-only'
        })
    }
}