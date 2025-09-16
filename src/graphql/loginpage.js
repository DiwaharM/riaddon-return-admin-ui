import { gql } from "@apollo/client";

export const login = gql`
mutation login($input:LoginInput){
    login(input:$input){
      error
      message
      isLogin
      needRedirect
      redirectUrl
      data{
         _id
         status
        shop
        accessToken
        code
        shopId
        scope
      }
    }
  }
`
export const install = gql`
mutation install($input:InstallInput){
    install(input:$input){
      error
      message
      isLogin
      needRedirect
      redirectUrl
      data{
         _id
         status
        shop
        accessToken
        code
        shopId
        scope
      }
    }
  }
`

export const collections = gql`
query collections {
  collections {
    id
    title
  }
}`

export const getAllProductsWithProductType = gql`
query getAllProductsWithProductType {
  getAllProductsWithProductType
}`

export const getAllProductsWithTags = gql`
query getAllProductsWithTags {
  getAllProductsWithTags
}`



export const getAllProductsWithSkuAndTitle = gql`

query getAllProductsWithSkuAndTitle($searchText:String){
  getAllProductsWithSkuAndTitle(searchText:$searchText){
    productId
    productTitle
  
    
  }
}`

export const createSizeChart = gql`
mutation createSizeChart($input: SizeChartInput) {
  createSizeChart(input: $input) {
    _id
    title
  }
}`

export const updateSizeChart1 = gql`
mutation updateSizeChart1($id:String, $input: UpdateSizeChartInput){
    updateSizeChart1(id:$id,input:$input){
      _id
      title
      status
    }
  }`

  export const getSingleSizeChart1 = gql`
  query getSingleSizeChart1($id: String){
    getSingleSizeChart1(id:$id){
      title
      imageName
      cornerHeader
      status
      collectionName
      collectionId
      priority
      currentUnit
      currentValue
      conversionValue
      videoType
      videoUrl
      displayType
      sizeGuideTab
      howToMeasureTab
      fitGuideTab
      condition{
        _id
        isAllProduct
        type
        conditionLists{
          _id
          type
          value
          label
        }
      }

      data{
        title
        type
      }
       
       
      
    }
  }`


