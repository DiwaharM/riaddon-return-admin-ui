
import { gql } from "@apollo/client";

export const getAllPaymentProvider = gql`
query getAllPaymentProvider {
    getAllPaymentProvider{
        _id
    provider
    title
    status
    key
    secert
    }
  }`

export const getSinglePaymentProvider = gql`
query getSinglePaymentProvider {
    getSinglePaymentProvider{
      _id
    provider
    title
    status
    key
    secert
    }
  }`

export const createPaymentProvider = gql`
mutation createPaymentProvider($input:PaymentProviderInput){
    createPaymentProvider(input:$input){
      _id
    provider
    title
    status
    key
    secert
  }
}`
export const updatePaymentProviderStatus = gql`
mutation updatePaymentProviderStatus($status:Boolean){
    updatePaymentProviderStatus(status:$status){
      _id
    provider
    title
    status
    key
    secert
    }
  }`

export const updatePaymentProvider = gql`
mutation updatePaymentProvider($id:String,$input:PaymentProviderInput){
    updatePaymentProvider(id:$id,input:$input){
      _id
    provider
    title
    status
    key
    secert
  }
}`