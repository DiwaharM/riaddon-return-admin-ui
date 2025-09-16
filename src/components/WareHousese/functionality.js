import { createSearchParams } from 'react-router-dom'
import WareHouseService from './service'
import countryDetails from "../../assets/country.json"

export async function createWareHouse(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new WareHouseService()
    service.createWareHouse(input)
        .then(da => {
            let data = da?.data?.createWareHouse
            if(!data?.error){
                setState((prev) => ({ ...prev, isLoading: false,showSuccessPopup: true }))
            }else if(data?.error){
                setState((prev) => ({ ...prev,
                      error:data?.error,
                      message:data?.message,
                     isLoading: false
                     }))

            }

        })
}



export async function getAllWareHouseWithSearchPagination(pageNo, limit, setState, searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new WareHouseService()
    service.getAllWareHouseWithSearchPagination(pageNo, limit, searchText)
        .then(da => {
            let result = da?.data?.getAllWareHouseWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}

export const getWareHouse = (id, setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new WareHouseService();
    service.getWareHouse(id).then(res => {
        let data = res?.data?.getWareHouse
        if (data) {

            setState((prev) => ({
                ...prev,
                _id: data?._id,
                warehouseName: data?.warehouseName,
                warehouseCode: data?.warehouseCode,
                addressLine1: data?.addressLine1,
                addressLine2: data?.addressLine2,
                addressLine3: data?.addressLine3,
                country: data?.country,
                state: data?.state,
                city: data?.city,
                pinCode: data?.pinCode,
                phoneNo: data?.phoneNo,
                isLoading: false,
                states: Object.keys(cleanedCountryDetails[data?.country] || []),
                cities: cleanedCountryDetails[data?.country][data?.state] || [],
            }));
        }
    })
}

const cleanedCountryDetails = Object.keys(countryDetails).reduce((acc, key) => {
    const cleanedKey = key.split(' ?')[0];
    acc[cleanedKey] = countryDetails[key];
    return acc;
}, {});


export async function updateWareHouse(id, input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new WareHouseService()
    service.updateWareHouse(id, input)
        .then(da => {
            let data = da?.data?.updateWareHouse
            if(!data?.error){
              getWareHouse(id, setState)
                setState((prev) => ({ ...prev, isLoading: false,
                    showSuccessPopup: true }))
            }else if(data?.error){
                setState((prev) => ({ ...prev,
                      error:data?.error,
                      message:data?.message,
                     isLoading: false
                     }))

            }

        })
}
export async function removeWareHouse(id, pageNo, limit, setState, searchText) {
    const service = new WareHouseService()
    service.removeWareHouse(id)
        .then(da => {
            let data = da?.data?.removeWareHouse
            getAllWareHouseWithSearchPagination(pageNo, limit, setState, searchText)

        })
}

export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/warehouses`, search: `?${createSearchParams(search)}` })
}