import { gql } from "@apollo/client";




export const getAllShipmentLabelWithWithOrderNo = gql`
query getAllShipmentLabelWithWithOrderNo($orderNo: String){
getAllShipmentLabelWithWithOrderNo(orderNo: $orderNo){
    _id
    reasonTitle
    returnOrderNumber
    orderStatus
    returnType
    }
    
  }
`



export const getAllPackages = gql`
query getAllPackages{
getAllPackages{
    _id
    id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit
    }
    
  }
`
export const getAllWareHouse = gql`
query getAllWareHouse{
getAllWareHouse{
    _id
    id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    city
    pinCode
    phoneNo
    }
    
  }`

export const getAllShipmentProviderEnabled = gql`
query getAllShipmentProviderEnabled {
    getAllShipmentProviderEnabled{
        _id
    logo
    name
    title
    status
    clientName
    apiKey
    }
  }`

export const reverseShipmentCreation = gql`
mutation reverseShipmentCreation($input:ReverseShipmentLabelInput){
  reverseShipmentCreation(input:$input){
    awbStatus
    awb
    labelUrl
    message
  }
}`