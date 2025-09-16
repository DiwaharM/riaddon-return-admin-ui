import { gql } from "@apollo/client";

export const createAutomation = gql`
mutation createAutomation($input:AutomationInput){
  createAutomation(input:$input){
    _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }

  }
}`


export const getAllAutomationWithSearchPagination = gql`
query getAllAutomationWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllAutomationWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
        _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }
    }
    }
    
  }
`

export const updateAutomation = gql`
mutation updateAutomation($id:String,$input:AutomationInput){
  updateAutomation(id:$id,input:$input){
    _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }

  }
}
`


export const updateAutomationStatus = gql`
mutation updateAutomationStatus($id:String,$status:Boolean){
  updateAutomationStatus(id:$id,status:$status){
    _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }

  }
}
`


export const getAutomation = gql`
query getAutomation($id:String){
  getAutomation(id:$id){
    _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventPaymentMode
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }

  }
}
`
export const removeAutomation = gql`
mutation removeAutomation($id:String){
  removeAutomation(id:$id){
    _id
    id
    name
    eventLabel
    event
    actionLabel
    action
    actionShipmentProviderId
    actionPackageId
    actionWarehouseId
    actionPaymentProviderId
    eventReasons{
      _id
      label
      reasonId
    }
    actionRefundTax
    actionReverseShipmentCost
    actionRestockingFees
    actionModeOfPayment
    eventDeliveryValue
    eventDeliveryOperator
    actionPackageConditionType
    status
    actionPackageConditions{
      _id
      operator
      value
      packageId
      unit
      compareFrom
      compareTo
    }
    actionWarehouseConditions{
        _id
      locationId
      locationName
       wareHouseId
    }

  }
}`


export const getAllLocation = gql`
query getAllLocation{
  getAllLocation{
    error
    message
    data{
      locationName
      locationId
    }
  
  }
}`
