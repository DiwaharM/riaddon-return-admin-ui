import { gql } from "@apollo/client";




export const getAllCountsOrderStatus = gql`
query getAllCountsOrderStatus{
getAllCountsOrderStatus{
    exchangeCompletedCount
    returnCompletedCount
    orderStatusOpenCount
    orderStatusInprogressCount
    orderStatusReceivedCount
    
  }
}`
export const getRecentlyActivityNotes = gql`
query getRecentlyActivityNotes{
getRecentlyActivityNotes{
    _id
    name
    message
    orderId
    creationDate
    returnOrderNumber
    
  }
}`