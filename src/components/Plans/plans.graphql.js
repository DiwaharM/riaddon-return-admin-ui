import { gql } from "@apollo/client";

export const createSubscription = gql`
mutation createSubscription($input:SubscriptionInput){
  createSubscription(input:$input){
    _id
    title
    priceLable
    price
    note
    features
    trialDays
    days
    status
  }
}`

export const updateSubscription = gql`
mutation  updateSubscription($id:String,$input:SubscriptionInput){
    updateSubscription(id:$id,input:$input){
       _id
      title
     priceLable
     price
     note
     features
     trialDays
     days
     status
   }
 }`


export const getAllEnabledSubscription = gql`

query getAllEnabledSubscription{
  getAllEnabledSubscription{
   data{
    _id
    title
    priceLable
    price
    note
    features
    trialDays
     days
    status
    activePlan

  }
     
  }
}`

export const getSubscription = gql`

query getSubscription{
    getSubscription{
      _id
       title
      priceLable
      price
      note
      features
      trialDays
      days
      status
    }
  }`

export const getAllSubscription = gql`

query getAllSubscription{
    getAllSubscription{
      _id
       title
      priceLable
      price
      note
      features
      trialDays
      days
      status
    }
  }`

export const appSubscriptionCreate = gql`
mutation  appSubscriptionCreate($id: String){
   appSubscriptionCreate(id: $id){
    appSubscription{
      createdAt
      currentPeriodEnd
      id
      lineItems{
        id
      }
      name
      returnUrl
      status
      test
      trialDays
      
      
    }
    confirmationUrl
    free
  }
}`

export const getAppSubscriptionCreate = gql`

query getAppSubscriptionCreate{
  getAppSubscriptionCreate{
    appSubscription{
       createdAt
      currentPeriodEnd
      id
      lineItems{
        id
      }
      name
      returnUrl
      status
      test
      trialDays
      
    }
    confirmationUrl
    userErrors
  }
}`


export const getRecurringApplicationCharge = gql`

query getRecurringApplicationCharge($chargeId:String){
  getRecurringApplicationCharge(chargeId:$chargeId){
    recurring_application_charge{
        activated_on
        api_client_id
        billing_on
        cancelled_on
        created_at
        currency
        decorated_return_url
        id
        name
        price
        return_url
        status
        test
        trial_days
        trial_ends_on
        updated_at

      
      
    }
    
  }
}`


export const getRecurringPlanDetails = gql`
query  getRecurringPlanDetails{
  getRecurringPlanDetails{
   name
   price
   trialEndOn
   trialDays
   currency
   billingOn
   chargeId
   status
   
 }
}`