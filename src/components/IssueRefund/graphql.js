import { gql } from "@apollo/client";


export const refundCalculate = gql`
query refundCalculate($id:String){
  refundCalculate(id:$id){
    Refund{
        orderId
        kind
        gateway
        parentId
        amount
        currency
        maximumRefundable
    }
    error
    message
  
  }
}
`
export const refundCreate = gql`
query refundCreate($id:String,$input:RefundsCalculateInput){
  refundCreate(id:$id,input:$input){
  
    error
    message
    refundId
  
  }
}
`
export const getAllEnabledPaymentProvider = gql`
query getAllEnabledPaymentProvider {
    getAllEnabledPaymentProvider{
        _id
    provider
    title
    status
    key
    secert
    }
  }`
  export const createPayoutLinksUsingContactDetails = gql`
  mutation  createPayoutLinksUsingContactDetails($orderId:String,$providerId:String,$input:PaymentLinksInput){
    createPayoutLinksUsingContactDetails(orderId:$orderId,providerId:$providerId,input:$input){
     error
     message
    
    
   }
  }`