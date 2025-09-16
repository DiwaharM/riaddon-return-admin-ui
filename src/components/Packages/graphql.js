import { gql } from "@apollo/client";

export const createPackages = gql`
mutation createPackages($input:PackagesInput){
  createPackages(input:$input){
    _id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit
    error
    message

  }
}`


export const getAllPackagesWithSearchPagination = gql`
query getAllPackagesWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllPackagesWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
        _id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit
    }
    }
    
  }
`

export const updatePackages = gql`
mutation updatePackages($id:String,$input:PackagesInput){
  updatePackages(id:$id,input:$input){
    _id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit
    error
    message
  }
}
`


export const getPackages = gql`
query getPackages($id:String){
  getPackages(id:$id){
    _id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit

  }
}
`
export const removePackages = gql`
mutation removePackages($id:String){
  removePackages(id:$id){
    _id
    name
    length
    width
    height
    dimensionsUnit
    weight
    weightUnit

  }
}`


