import { gql } from "@apollo/client";

export const createWebHook = gql`
mutation createWebHook($input:WebHookInput){
  createWebHook(input:$input){
    _id
    id
   payloadUrl
    events
    name

  }
}`


export const getAllWebHookWithSearchPagination = gql`
query getAllWebHookWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllWebHookWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
    _id
    id
   payloadUrl
    events
    name
    Date
    status
    }
    }
    
  }
`

export const updateWebHook = gql`
mutation updateWebHook($id:String,$input:WebHookInput){
  updateWebHook(id:$id,input:$input){
    _id
    id
   payloadUrl
    headerKey
    headerValue
    events
    name
    status

  }
}
`


export const updateWebHookStatus = gql`
mutation updateWebHookStatus($id:String,$status:Boolean){
  updateWebHookStatus(id:$id,status:$status){
    _id
    id
   payloadUrl
    headerKey
    headerValue
    events
    name
    status

  }
}
`


export const getSingleWebHook = gql`
query getSingleWebHook($id:String){
  getSingleWebHook(id:$id){
 
    _id
    id
   payloadUrl
    headerKey
    headerValue
    events
    name
    status

  }
}
`
export const removeWebHook = gql`
mutation removeWebHook($id:String){
  removeWebHook(id:$id){
    _id
    id
   payloadUrl
    headerKey
    headerValue
    events
    name
    status
  
    
  }
}`



