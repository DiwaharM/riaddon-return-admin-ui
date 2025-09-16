
import { gql } from "@apollo/client";

export const getAllIntegration = gql`
query getAllIntegration {
    getAllIntegration{
       _id
      connector
      status
      title
    }
  }`
export const getSingleIntegrations = gql`
query getSingleIntegrations {
    getSingleIntegrations{
       _id
    connector
      status
      title
      clientId

    }
  }`
export const integrateMobileAppConfiguration = gql`
  mutation integrateMobileAppConfiguration($input:IntegrationInput){
    integrateMobileAppConfiguration(input:$input){
     error
      message
    }
  }`

export const disconnectIntegrateMobileAppConfiguration = gql`
  mutation disconnectIntegrateMobileAppConfiguration($input:IntegrationInput){
    disconnectIntegrateMobileAppConfiguration(input:$input){
     error
      message
    }
  }`
export const createIntegration = gql`
mutation createIntegration($input:IntegrationsInput){
    createIntegration(input:$input){
        _id
      status
      connector
      clientId
      shopId
    }
  }`

export const updateIntegrationStatus = gql`
mutation updateIntegrationStatus($input:IntegrationsInput){
    updateIntegrationStatus(input:$input){
      _id
      status
      connector
    }
  }`