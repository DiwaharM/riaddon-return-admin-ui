
import { getShopDetails } from '../Account/functionality'
import SettingsService from '../settings/settings.service'

export async function updateSettingsDisplay(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new SettingsService()
    service.updateSettingsDisplay(input)
        .then(da => {
            let data = da?.data?.updateSettingsDisplay
            getSingleSetting(setState)
            setState((prev) => ({ ...prev, isLoading: false }))
        })
}

export function getSingleSettingsSizeChartWithClientId(client, clientId, input) {
    const service = new SettingsService()
    service.getSingleSettingsSizeChartWithClientId(client, clientId, input)
        .then(da => {
            let data = da?.data?.getSingleSettingsSizeChartWithClientId
            // setState((prev) => ({ ...prev, setting: data, title: data?.title }))
        })
}

export function getSingleSetting(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new SettingsService()
    service.getSingleSetting()
        .then(da => {
            let data = da?.data?.getSingleSetting

            if (setState) {
                setState((prev) => ({
                    ...prev,
                    settingData: data, isLoading: false
                }))

            }
        })
}