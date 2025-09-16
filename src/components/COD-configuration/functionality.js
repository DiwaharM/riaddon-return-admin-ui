import CODService from './service'

export async function createCOD(input, setState) {
    const service = new CODService()
    service.createCOD(input)
        .then(da => {
            let data = da?.data?.createCOD
            getSingleCOD(setState)
        })
}


export const getSingleCOD = (setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new CODService();
    service.getSingleCOD().then(res => {
        let data = res?.data?.getSingleCOD
        if (data) {

            setState((prev) => ({
                ...prev,
                _id: data?._id,
                isBank: data?.isBank,
                isUpi: data?.isUpi,
                isLoading: false


            }));
        } else {
            setState((prev) => ({ ...prev, isLoading: false }))

        }
    })
}


