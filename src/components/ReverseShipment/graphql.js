import { gql } from "@apollo/client";

export const createReverseShipment = gql`
mutation createReverseShipment($input:ReverseShipmentInput){
  createReverseShipment(input:$input){
    _id
    originalPaymentMethod
    enableFatFees
    enableshipmentCost
    enableReturnFees
    enableExchangeFees
    returnCharge
    exchangeCharge
    returnType
    exchangeType
    enableFirstTimeFree

  }
}
`

export const getSingleReverseShipment = gql`
query getSingleReverseShipment{
  getSingleReverseShipment{

     _id
    originalPaymentMethod
    enableFatFees
    enableshipmentCost
    enableReturnFees
    enableExchangeFees
    returnCharge
    exchangeCharge
    returnType
    exchangeType
    enableFirstTimeFree
   
  }
}
`
