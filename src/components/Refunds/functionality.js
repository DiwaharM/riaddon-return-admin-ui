import RefundService from './service'

export async function createRefund(input, setState) {
    const service = new RefundService()
    service.createRefund(input)
        .then(da => {
            let data = da?.data?.createRefund
            getSingleRefund(setState)
        })
}


export const getSingleRefund = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new RefundService();
    service.getSingleRefund().then(res => {
        let data = res?.data?.getSingleRefund
        if (data) {

            setState((prev) => ({
                ...prev,
                _id: data?._id,
                originalPaymentMethod: data?.originalPaymentMethod,
                isLoading: false


            }));
        } else {
            setState((prev) => ({ ...prev, isLoading: false }))

        }
    })
}


