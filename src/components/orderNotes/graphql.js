import { gql } from "@apollo/client";

export const createOrderNotes = gql`
mutation createOrderNotes($input:OrderNotesInput){
  createOrderNotes(input:$input){
    _id
    name
    message
    orderId
    creationDate
    returnOrderNumber
  }
}`


export const getAllOrderNotes = gql`
query getAllOrderNotes($orderId: String){
getAllOrderNotes(orderId: $orderId){
    _id
    name
    message
    orderId
    creationDate
    returnOrderNumber
  }
}
`

export const updateOrderNotes = gql`
mutation updateOrderNotes($id:String,$input:OrderNotesInput){
  updateOrderNotes(id:$id,input:$input){
    _id
    name
    message
    orderId
    creationDate
  }
}
`


export const getOrderNotes = gql`
query getOrderNotes($id:String){
  getOrderNotes(id:$id){
    _id
    name
    message
    orderId
    creationDate
  }
}
`
export const removeOrderNotes = gql`
mutation removeOrderNotes($id:String){
  removeOrderNotes(id:$id){
    _id
    name
    message
    orderId
    creationDate

  }
}`


