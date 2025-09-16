import { gql } from "@apollo/client";

  export const getShopDetails = gql`
  query  getShopDetails{
    getShopDetails{
      _id
      code
      shop
      shopId
      status
    }
  }`



export const appSubscriptionCancel = gql`

query appSubscriptionCancel{
  appSubscriptionCancel{
    appSubscription{
      id
      status
    }
    userErrors
   
  }
}`