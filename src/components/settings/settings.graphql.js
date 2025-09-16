import { gql } from "@apollo/client";

export const updateSettingsDisplay = gql`
mutation updateSettingsDisplay($input:SettingsInput){
    updateSettingsDisplay(input:$input){
      status
    }
  }`

export const getSingleSettingsSizeChartWithClientId = gql`
  query getSingleSettingsSizeChartWithClientId($clientId:String,$input:SettingsInput){
    getSingleSettingsSizeChartWithClientId(clientId:$clientId,input:$input){
      id
      display
      status
    }
  }`



export const getSingleSetting = gql`
query getSingleSetting{
    getSingleSetting{
      id
      display
      status
    }
  }`