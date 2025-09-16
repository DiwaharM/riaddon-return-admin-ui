import { gql } from "@apollo/client";

export const createWareHouse = gql`
mutation createWareHouse($input:WareHouseInput){
  createWareHouse(input:$input){
    _id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    pinCode
    phoneNo
    city
    error
    message

  }
}`


export const getAllWareHouseWithSearchPagination = gql`
query getAllWareHouseWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllWareHouseWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
        _id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    pinCode
    phoneNo
    city
    }
    }
    
  }
`

export const updateWareHouse = gql`
mutation updateWareHouse($id:String,$input:WareHouseInput){
  updateWareHouse(id:$id,input:$input){
    _id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    pinCode
    phoneNo
    city
    error
    message

  }
}
`

export const removeWareHouse = gql`
mutation removeWareHouse($id:String){
  removeWareHouse(id:$id){
    _id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    pinCode
    phoneNo
    city

  }
}`


export const getWareHouse = gql`
query getWareHouse($id:String){
  getWareHouse(id:$id){
    _id
    warehouseCode
    warehouseName
    addressLine1
    addressLine2
    addressLine3
    country
    state
    pinCode
    phoneNo
    city

  }
}`
