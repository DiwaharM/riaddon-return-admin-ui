import IssueRefundService from "./service";

export const refundCalculate = (id, setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new IssueRefundService();
    service.refundCalculate(id).then(res => {
        let data = res?.data?.refundCalculate

      
        if (data) {
            const refundTotal = data?.Refund?.reduce(
                (acc, item) => acc + parseFloat(item.amount || 0),
                0
            )
            console.log("data,",data,refundTotal)
            setState((prev) => ({
                ...prev,
                refundDetails: data || [],
                total:refundTotal,
                isLoading: false

            }));
        } else {
            setState((prev) => ({
                ...prev,
                isLoading: false

            }));
        }
    })
}

export const refundCreate = (id, input, setState, getAllNotes, onClose, getSingleOrder) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new IssueRefundService();
    service.refundCreate(id, input).then(res => {
        let data = res?.data?.refundCreate
        onClose()
        getSingleOrder()
        getAllNotes()
        setState((prev) => ({
            ...prev,
            refundCreateDetails: data || '',
            isLoading: false

        }));

    })
}
export const getAllEnabledPaymentProvider = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new IssueRefundService();
    service.getAllEnabledPaymentProvider().then(res => {
        let data = res?.data?.getAllEnabledPaymentProvider
        setState((prev) => ({
            ...prev,
            paymentProviderDetails: data || '',
            isLoading: false,
            // selectedProviderId:data[0]?._id || ''
        }));

    })
}
export const createPayoutLinksUsingContactDetails = (orderId, providerId, input, setState, getAllNotes, onClose, getSingleOrder) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new IssueRefundService();
    service.createPayoutLinksUsingContactDetails(orderId, providerId, input).then(res => {
        let data = res?.data?.createPayoutLinksUsingContactDetails
        onClose()
        getSingleOrder()
        getAllNotes()
        setState((prev) => ({ ...prev, isLoading: false }))



    })
}