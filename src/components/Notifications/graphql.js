import { gql } from "@apollo/client";




export const getAllEmailTemplateWithSearchPagination = gql`
query getAllEmailTemplateWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllEmailTemplateWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
        _id
        event
        description
        status
    }
    }
    
  }
`

export const getShopDetailsWithEmailId = gql`
query getShopDetailsWithEmailId{
getShopDetailsWithEmailId{
        emailId
        shop
    }
    
  }
`

export const updateEmailId = gql`
mutation updateEmailId($emailId:String){
  updateEmailId(emailId:$emailId){
    emailId
        shop
  }
}`


export const updateEmailTemplate = gql`
mutation updateEmailTemplate($id:String,$input:EmailTemplateInput){
  updateEmailTemplate(id:$id,input:$input){
    _id
    event
    description
    status
    subject
    message
    cc
    bcc
  }
}
`

export const updateEmailTemplateUpdateStatus = gql`
mutation updateEmailTemplateUpdateStatus($id:String,$status:Boolean){
  updateEmailTemplateUpdateStatus(id:$id,status:$status){
    _id
    event
    description
    status
    subject
    message
    cc
    bcc
  }
}
`
export const getEmailTemplate = gql`
query getEmailTemplate($id:String){
  getEmailTemplate(id:$id){
    _id
    event
    description
    status
    subject
    message
    cc
    bcc

  }
}
`


