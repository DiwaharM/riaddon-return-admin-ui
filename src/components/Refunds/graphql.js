import { gql } from "@apollo/client";

export const createRefund = gql`
mutation createRefund($input:RefundInput){
  createRefund(input:$input){
    _id
    originalPaymentMethod

  }
}
`

export const getSingleRefund = gql`
query getSingleRefund{
  getSingleRefund{
    _id
    originalPaymentMethod
   
  }
}
`
