
import { gql } from "@apollo/client";

export const getAllShipmentProvider = gql`
query getAllShipmentProvider {
    getAllShipmentProvider{
        _id
    logo
    name
    title
    status
    clientName
    apiKey
    }
  }`

export const getSingleShipmentProvider = gql`
query getSingleShipmentProvider {
    getSingleShipmentProvider{
        _id
    logo
    name
    title
    status
    clientName
    apiKey
    }
  }`

export const createShipmentProvider = gql`
mutation createShipmentProvider($input:ShipmentProviderInput){
    createShipmentProvider(input:$input){
        _id
    logo
    name
    title
    status
    clientName
    apiKey
  }
}`
export const updateShipmentProviderStatus = gql`
mutation updateShipmentProviderStatus($status:Boolean){
    updateShipmentProviderStatus(status:$status){
        _id
    logo
    name
    title
    status
    clientName
    apiKey
    }
  }`

export const updateShipmentProvider = gql`
mutation updateShipmentProvider($id:String,$input:ShipmentProviderInput){
    updateShipmentProvider(id:$id,input:$input){
        _id
    logo
    name
    title
    status
    clientName
    apiKey
  }
}`