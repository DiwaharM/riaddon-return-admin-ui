import { gql } from "@apollo/client";

export const getSingleExchange = gql`
query getSingleExchange{
  getSingleExchange{
     _id
    status
    exchangePayMent
    exchangeOptions
    exchangeItemOutofStock
    exchangePercentage
    exchangnePrice
    exchangeCondition{
      id
      title
      type
    }
  }
}`

export const getProductDataUsingProductIdsAdmin = gql`

query getProductDataUsingProductIdsAdmin($id:String){
  getProductDataUsingProductIdsAdmin(id:$id){
    image
    options{
      name
      values
    }
    productId
    productImage
    productTitle
    variant{
      options{
        name
        value
      }
      value
      price
      variantTitle
      variantId
      
      
    }
    
  }
}`
export const getAllProductDataUsingProductTitle = gql`

query getAllProductDataUsingProductTitle($productTitle:String){
  getAllProductDataUsingProductTitle(productTitle:$productTitle){
    image
    options{
      name
      values
    }
    productId
    productImage
    productTitle
    variant{
      options{
        name
        value
      }
      value
      price
      variantTitle
      variantId
      
      
    }
    
  }
}`

export const updateExchangeItemsReturnToExchange = gql`
mutation updateExchangeItemsReturnToExchange($id:String,$returnType:String,$input:ExchangeItemsInput){
  updateExchangeItemsReturnToExchange(id:$id,returnType:$returnType,input:$input){
    _id
    currencyCode
    customerName
    email
    orderId
    orderNo
    phone
    totalTax
    total
    subTotal
    customerId
    items{
      currentQuantity
      image
      price
      productId
      productTitle
      quantity
      variantId
      variantTitle
      productTags
      
    }
    shippingAddress{
      address
      city
      country
      countryCode
      name
      phone
      province
      zip
    }
    billingAddress{
      address
      city
      country
      countryCode
      name
      phone
      province
      zip
    }
   
    itemValue
    priceDifference
    totalDue
    selectedAmount
    invoiceCheckOutUrl
    draftOrderId
    reasonId

  }
}`

export const createSelectedPriceConvertReturnToExchange = gql`
mutation createSelectedPriceConvertReturnToExchange($id:String,$priceDifference:Float,$itemValue:Float){
  createSelectedPriceConvertReturnToExchange(id:$id,priceDifference:$priceDifference,itemValue:$itemValue){
    _id
    currencyCode
    customerName
    email
    orderId
    orderNo
    phone
    totalTax
    total
    subTotal
    customerId
    items{
      currentQuantity
      image
      price
      productId
      productTitle
      quantity
      variantId
      variantTitle
      productTags
    }
    shippingAddress{
      address
      city
      country
      countryCode
      name
      phone
      province
      zip
    }
    billingAddress{
      address
      city
      country
      countryCode
      name
      phone
      province
      zip
    }
   
    itemValue
    priceDifference
    totalDue
    selectedAmount
    invoiceCheckOutUrl
    draftOrderId
    reasonId
    customerTags

  }
}`
export const createExchangeOrder = gql`
mutation createExchangeOrder($id:String){
  createExchangeOrder(id:$id){
    error
    message
    
  }
}`
export const createExchangeOrderConvertReturnToExchange = gql`
mutation createExchangeOrderConvertReturnToExchange($id:String){
  createExchangeOrderConvertReturnToExchange(id:$id){
    error
    message
    
  }
}`