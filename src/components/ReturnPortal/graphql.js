import { gql } from "@apollo/client";

export const createReturnPortal = gql`
mutation createReturnPortal($input:ReturnPortalInput){
  createReturnPortal(input:$input){
     _id
    title
    leftContent
    cardTitle
    cardButtonLabel
    orderNumberPlaceHolder
    orderNumberInfo
    emailPlaceHolder
    refundContent
  }
}
`


export const getSingleReturnPortal = gql`
query getSingleReturnPortal{
    getSingleReturnPortal{
       _id
      title
      leftContent
      cardTitle
      cardButtonLabel
      orderNumberPlaceHolder
      orderNumberInfo
      emailPlaceHolder
      status
      refundContent
      itemSelectionPageTitle,
      reasonSelectionPageTitle,
      returnAndExchangePageTitle,
      exchangeCardTitle,
      returnCardTitle,
      refundTitle,
      originalPaymentTitle,
      exchangeValueTitle,
      exchangeOptionTitle,
      exchangeReviewTitle,
      exchangeReviewPaymentLabel,
      itemValueLabel,
      priceDifferenceLabel,
      totalDueLabel,
      totalRefundLabel,
      oldProductTag,
      newProductTag,
      payNowTitle,
      payNowLeftContent,
      payNowButtonLabel,
      exchangeSubmittedTitle,
      exchangeSubmittedLeftContent,
      imageUploadTitle,
      uploadingMessage,
      backButtonLabel
      continueButtonLabel
      sumbitButtonLabel
      shopMoreButtonLabel
      returnSubmissionTitle
      returnSubmissionLeftContent


    }
  }`

export const returnPortalReset = gql`
query returnPortalReset{
    returnPortalReset{
       _id
      title
      leftContent
      cardTitle
      cardButtonLabel
      orderNumberPlaceHolder
      orderNumberInfo
      emailPlaceHolder
      status
      refundContent
      itemSelectionPageTitle,
      reasonSelectionPageTitle,
      returnAndExchangePageTitle,
      exchangeCardTitle,
      returnCardTitle,
      refundTitle,
      originalPaymentTitle,
      exchangeValueTitle,
      exchangeOptionTitle,
      exchangeReviewTitle,
      exchangeReviewPaymentLabel,
      itemValueLabel,
      priceDifferenceLabel,
      totalDueLabel,
      totalRefundLabel,
      oldProductTag,
      newProductTag,
      payNowTitle,
      payNowLeftContent,
      payNowButtonLabel,
      exchangeSubmittedTitle,
      exchangeSubmittedLeftContent,
      imageUploadTitle,
      uploadingMessage,
      backButtonLabel
      continueButtonLabel
      sumbitButtonLabel
      shopMoreButtonLabel
      returnSubmissionTitle,
      returnSubmissionLeftContent

    }
  }`