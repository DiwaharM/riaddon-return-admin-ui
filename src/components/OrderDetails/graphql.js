import { gql } from "@apollo/client";




export const getAllOrderDetailsWithSearchPagination = gql`
query getAllOrderDetailsWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String,$orderStatus:String){
getAllOrderDetailsWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText,orderStatus:$orderStatus){
    count
    data{
      _id
      status
      returnType
      image
      exchangeOrderStatus
      orderStatus
      paymentStatus
      date
      orderNo
      id
      reasonTitle
      returnOrderNumber
      awb
      labelUrl
    }
    
  }
}`







export const getSingleOrderDetailsV2 = gql`
query getSingleOrderDetailsV2($id:String){
  getSingleOrderDetailsV2(id:$id){
    _id
    customerName
    email
    orderNo
    phone
    totalTax
    total
    subTotal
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
    reasonTitle
    reasonLabel
    date
    paymentMode
    exchangeOrderStatus
    orderStatus
    paymentStatus
    status
    selectedQuantity
    selectedItems{
    _id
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
    exchangeItems{
    _id
    image
    price
    productId
    productTitle
    quantity,
    variantId
    variantTitle
    itemId

    }
    imageUrl
    refundType
    returnType
    markAsReceived
    upiId
    beneficiaryName
    type
    accountNumber
    ifscCode
    awb
    labelUrl
    returnOrderNumber
    blockStatus
    isAWBGenerated
    refundId
    reverseFulfillmentOrderLineItemId
    finalRefundAmount
    IssueRefundtype
    exchangeOrderId
    exchangeOptionsType
  }
}
`

export const returnRejectOrderStatus = gql`
mutation returnRejectOrderStatus($id:String,$input:RejectOrderInput){
  returnRejectOrderStatus(id:$id,input:$input){
    _id
    customerName
    email
    orderNo
    phone
    totalTax
    total
    subTotal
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
    reasonTitle
    date
    paymentMode
    exchangeOrderStatus
    orderStatus
    paymentStatus
    status
    selectedQuantity
    selectedItems{
    _id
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
    exchangeItems{
    _id
    image
    price
    productId
    productTitle
    quantity,
    variantId
    variantTitle
    itemId

    }
    imageUrl
    refundType
    returnType
    markAsReceived
    upiId
    beneficiaryName
  }
}
`


export const updateAWBTrackingNumber = gql`
mutation updateAWBTrackingNumber($id:String,$shipmentProviderId:String,$awb:String){
  updateAWBTrackingNumber(id:$id,shipmentProviderId:$shipmentProviderId,awb:$awb){
    error
    message
 
  }
}
`
export const updateMarkASReceived = gql`
mutation updateMarkASReceived($id:String,$markAsReceived:Boolean){
  updateMarkASReceived(id:$id,markAsReceived:$markAsReceived){
    _id
    customerName
    email
    orderNo
    phone
    totalTax
    total
    subTotal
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
    reasonTitle
    date
    paymentMode
    exchangeOrderStatus
    orderStatus
    paymentStatus
    status
    selectedQuantity
    selectedItems{
    _id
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
    exchangeItems{
    _id
    image
    price
    productId
    productTitle
    quantity,
    variantId
    variantTitle
    itemId

    }
    imageUrl
    refundType
    returnType
    markAsReceived
    upiId
    beneficiaryName
  }
}
`

export const updateMarkasClosedStatus = gql`
mutation updateMarkasClosedStatus($id:String,$markAsClose:Boolean){
  updateMarkasClosedStatus(id:$id,markAsClose:$markAsClose){
    _id
    customerName
    email
    orderNo
    phone
    totalTax
    total
    subTotal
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
    reasonTitle
    date
    paymentMode
    exchangeOrderStatus
    orderStatus
    paymentStatus
    status
    selectedQuantity
    selectedItems{
    _id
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
    exchangeItems{
    _id
    image
    price
    productId
    productTitle
    quantity,
    variantId
    variantTitle
    itemId

    }
    imageUrl
    refundType
    returnType
    markAsReceived
    upiId
    beneficiaryName
  }
}
`