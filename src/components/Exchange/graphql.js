import { gql } from "@apollo/client";

export const createExchange = gql`
mutation createExchange($input:ExchangeInput){
  createExchange(input:$input){
       _id
    status
    exchangePayMent
    exchangeOptions
    exchangeItemOutofStock
    exchangePercentage
    exchangnePrice
  }
}
`

export const getSingleExchange = gql`
query getSingleExchange{
  getSingleExchange{
     _id
    status
    exchangePayMent
    exchangeOptions
    exchangeItemOutofStock
    exchangePercentage
    exchangnePrice
    exchangeCondition{
      id
      type
      title
    }
  }
}
`
export const getAllProductsWithSkuAndTitle = gql`
query getAllProductsWithSkuAndTitle($searchText:String){
  getAllProductsWithSkuAndTitle(searchText:$searchText){
    productId
    productTitle
  
    
  }
}`