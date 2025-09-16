import { gql } from "@apollo/client";

export const createReturnPolicy = gql`
mutation createReturnPolicy($input:ReturnPolicyInput){
    createReturnPolicy(input:$input){
      _id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }
    
      
    }
  }`

export const updateReturnPolicy = gql`
mutation updateReturnPolicy($id:String,$input:ReturnPolicyInput){
    updateReturnPolicy(id:$id,input:$input){
      _id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }
    
      
    }
  }`
export const updateReturnPolicyStatus = gql`
mutation updateReturnPolicyStatus($id:String,$status:Boolean){
    updateReturnPolicyStatus(id:$id,status:$status){
      _id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }
    
      
    }
  }`
export const getAllReturnPolicyWithSearchPagination = gql`
query getAllReturnPolicyWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllReturnPolicyWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
       _id
      id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }
  
    }
    
  }
}`
export const getReturnPolicy = gql`
query getReturnPolicy($id:String){
  getReturnPolicy(id:$id){
    _id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }

  }
}
`

export const removeReturnPolicy = gql`
mutation removeReturnPolicy($id:String){
  removeReturnPolicy(id:$id){
    _id
      name
      refund
      action
      status
      condition{
        _id
        type
        operator
        value
      }
   
  }
}`






