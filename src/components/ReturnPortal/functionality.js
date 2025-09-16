import ReturnPortalService from './service'

export async function createReturnPortal(input,setState)   {
    const service = new ReturnPortalService()
    service.createReturnPortal(input)
        .then(da => {
            let data = da?.data?.createReturnPortal
            getSingleReturnPortal(setState)
        })
}
export async function updateShopStatus(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new SettingsService()
    service.updateShopStatus(input)
        .then(da => {
            let data = da?.data?.updateShopStatus
            getShopDetails(setState)
            setState((prev) => ({ ...prev, isLoading: false }))
        })
}

export const getSingleReturnPortal = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new ReturnPortalService();
    service.getSingleReturnPortal().then(res => {
        let data = res?.data?.getSingleReturnPortal
        if(data){
    
        setState((prev) => ({
            ...prev,
            title: data?.title,
            leftContent:data?.leftContent,
            cardTitle:data?.cardTitle,
            cardButtonLabel:data?.cardButtonLabel,
            orderNumberPlaceHolder:data?.orderNumberPlaceHolder,
            orderNumberInfo:data?.orderNumberInfo,
            emailPlaceHolder:data?.emailPlaceHolder,
            refundContent:data?.refundContent,
            itemSelectionPageTitle : data?.itemSelectionPageTitle,
            reasonSelectionPageTitle : data?.reasonSelectionPageTitle,
            returnAndExchangePageTitle : data?.returnAndExchangePageTitle,
            exchangeCardTitle : data?.exchangeCardTitle,
            returnCardTitle : data?.returnCardTitle,
            refundTitle : data?.refundTitle,
            originalPaymentTitle : data?.originalPaymentTitle,
            exchangeValueTitle : data?.exchangeValueTitle,
            exchangeOptionTitle : data?.exchangeOptionTitle,
            exchangeReviewTitle : data?.exchangeReviewTitle,
            exchangeReviewPaymentLabel : data?.exchangeReviewPaymentLabel,
            itemValueLabel : data?.itemValueLabel,
            priceDifferenceLabel : data?.priceDifferenceLabel,
            totalDueLabel : data?.totalDueLabel,
            totalRefundLabel : data?.totalRefundLabel,
            oldProductTag : data?.oldProductTag,
            newProductTag : data?.newProductTag,
            payNowTitle : data?.payNowTitle,
            payNowLeftContent : data?.payNowLeftContent,
            payNowButtonLabel : data?.payNowButtonLabel,
            exchangeSubmittedTitle : data?.exchangeSubmittedTitle,
            exchangeSubmittedLeftContent : data?.exchangeSubmittedLeftContent,
            imageUploadTitle :data?.imageUploadTitle,
            uploadingMessage :data?.uploadingMessage,
            backButtonLabel:data?.backButtonLabel,
            continueButtonLabel:data?.continueButtonLabel,
            sumbitButtonLabel:data?.sumbitButtonLabel,
            shopMoreButtonLabel:data?.shopMoreButtonLabel,
            returnSubmissionTitle:data?.returnSubmissionTitle,
            returnSubmissionLeftContent:data?.returnSubmissionLeftContent,
            isLoading: false


        }));
        
    }
    } )
}

export const returnPortalReset = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new ReturnPortalService();
    service.returnPortalReset().then(res => {
        let data = res?.data?.returnPortalReset
        getSingleReturnPortal(setState)
       
    } )
}






export const tabForm = [
    { name: 'Landing page' },
    { name: 'Item Selection Page' },
    { name: 'Reason Selection Page' },
    { name: 'Return/Exchange Page' },
    { name: 'Refund Method Page' },
    { name: 'Return Submission Page(Original Method)' },
    { name: 'Exchange Product Detail' },
    { name: 'Exchange Review Page' },
    { name: 'Pay Now' },
    { name: 'Exchange Submission Page' },
    { name: 'Image Upload Page' },
    { name: 'Buttons'},
];