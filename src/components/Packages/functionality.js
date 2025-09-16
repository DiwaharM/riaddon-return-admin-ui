import { createSearchParams } from 'react-router-dom'
import PackagesService from './service'
import { getAllPackages } from '../ReverseShipmentLabel/functionality'

export async function createPackages(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new PackagesService()
    service.createPackages(input)
        .then(da => {
            let data = da?.data?.createPackages
            if (!data?.error) {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    showSuccessPopup: true,
                    selectedPackage: data._id,
                }))
                getAllPackages(setState)

            } else if (data?.error) {
                setState((prev) => ({
                    ...prev,
                    error: data?.error,
                    message: data?.message,
                    isLoading: false
                }))

            }

            // setState((prev) => ({ ...prev,
            //     selectedPackage:data._id,
            //     isLoading: false }))

        })
}
export async function createPackagesV1(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PackagesService()
    service.createPackages(input)
        .then(da => {
            let data = da?.data?.createPackages
            getAllPackages(setState)

            setState((prev) => ({
                ...prev,
                selectedPackage: data._id,
                isLoading: false
            }))

        })
}


export async function getAllPackagesWithSearchPagination(pageNo, limit, setState, searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PackagesService()
    service.getAllPackagesWithSearchPagination(pageNo, limit, searchText)
        .then(da => {
            let result = da?.data?.getAllPackagesWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}





export async function updatePackages(id, input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PackagesService()
    service.updatePackages(id, input)
        .then(da => {
            let data = da?.data?.updatePackages
            if (!data?.error) {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    showSuccessPopup: true,
                }))
                getPackages(id, setState)


            } else if (data?.error) {
                setState((prev) => ({
                    ...prev,
                    error: data?.error,
                    message: data?.message,
                    isLoading: false
                }))

            }
        })
}
export async function removePackages(id, pageNo, limit, setState, searchText) {
    const service = new PackagesService()
    service.removePackages(id)
        .then(da => {
            let data = da?.data?.removePackages
            getAllPackagesWithSearchPagination(pageNo, limit, setState, searchText)

        })
}

export const getPackages = (id, setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new PackagesService();
    service.getPackages(id).then(res => {
        let data = res?.data?.getPackages
        if (data) {

            setState((prev) => ({
                ...prev,
                _id: data?._id,
                name: data?.name,
                length: data?.length,
                width: data?.width,
                height: data?.height,
                dimensionsUnit: data?.dimensionsUnit,
                weight: data?.weight,
                weightUnit: data?.weightUnit,
                isLoading: false
            }));
        }
    })
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/packages`, search: `?${createSearchParams(search)}` })
}