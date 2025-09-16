import { gql } from "@apollo/client";

export const createReturnReason = gql`
mutation createReturnReason($input:ReturnReasonInput){
    createReturnReason(input:$input){
      _id
      type
      reasonTitle
      allowExchange
      allowReturn
      collectionPictures
      collectionOptional
      reasonLabel
      condition{
        _id
        type
         title
        value
      }
      returnReasonLabel{
        _id
        title
        type
        days
      }
      
    }
  }`


export const getAllReturnReasonWithSearchPagination = gql`
query getAllReturnReasonWithSearchPagination($pageNo: Int, $limit: Int,$searchText: String){
getAllReturnReasonWithSearchPagination(pageNo: $pageNo, limit: $limit,searchText: $searchText){
    count
    data{
       _id
      id
    type
    reasonTitle
    allowExchange
    allowReturn
    collectionPictures
    status
    reasonLabel
    condition{
      _id
      type
       title
      value
    }
    returnReasonLabel{
      _id
      title
      type
      days
    }
    }
    
  }
}`

export const getReturnReasonAdmin = gql`
query getReturnReasonAdmin($id:String){
  getReturnReasonAdmin(id:$id){
    _id
    id
    type
    reasonTitle
    allowExchange
    allowReturn
    status
    collectionOptional
    collectionPictures
    condition{
      _id
    type
    title
    value
    }
    reasonLabel
  }
}`
export const getAllReturnReasonWithoutCondition = gql`
query getAllReturnReasonWithoutCondition($reasonType:String){
getAllReturnReasonWithoutCondition(reasonType:$reasonType){
    
       _id
      id
    type
    reasonTitle
    allowExchange
    allowReturn
    collectionPictures
    status
    condition{
      _id
      type
       title
      value
    }
    reasonLabel
    
  }
}`


export const removeReturnReason = gql`
mutation removeReturnReason($id:String){
  removeReturnReason(id:$id){
    _id
    type
    reasonTitle
    allowExchange
    allowReturn
    collectionPictures
    condition{
      _id
      type
       title
      value
    }
    returnReasonLabel{
      _id
      title
      type
      days
    }
  }
}`


export const updateAllowExchange = gql`
mutation  updateAllowExchange($id:String,$allowExchange:Boolean){
  updateAllowExchange(id:$id,allowExchange:$allowExchange){
   _id
   type
   reasonTitle
   allowExchange
   allowReturn
   collectionPictures
   condition{
     _id
     type
      title
     value
   }
   returnReasonLabel{
     _id
     title
     type
     days
   }
 }
}`


export const updateAllowReturn = gql`
mutation  updateAllowReturn($id:String,$allowReturn:Boolean){
  updateAllowReturn(id:$id,allowReturn:$allowReturn){
   _id
   type
   reasonTitle
   allowExchange
   allowReturn
   collectionPictures
   condition{
     _id
     type
      title
     value
   }
   returnReasonLabel{
     _id
     title
     type
     days
   }
 }
}`
export const updateCollectPicture = gql`
mutation  updateCollectPicture($id:String,$collectionPictures:String){
  updateCollectPicture(id:$id,collectionPictures:$collectionPictures){
   _id
   type
   reasonTitle
   allowExchange
   allowReturn
   collectionPictures
   condition{
     _id
     type
      title
     value
   }
   returnReasonLabel{
     _id
     title
     type
     days
   }
 }
}`