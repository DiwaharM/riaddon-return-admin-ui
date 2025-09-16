import { gql } from "@apollo/client";

export const createCOD = gql`
mutation createCOD($input:CODInput){
  createCOD(input:$input){
    _id
    isUpi
    isBank
  }
}
`

export const getSingleCOD = gql`
query getSingleCOD{
  getSingleCOD{
     _id
    isUpi
    isBank
  }
}
`
