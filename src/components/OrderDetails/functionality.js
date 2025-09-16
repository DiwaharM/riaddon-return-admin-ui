import { createSearchParams } from 'react-router-dom'
import OrderDetailsService from './service'
import { getAllOrderNotes } from '../orderNotes/functionality'

export async function getAllOrderDetailsWithSearchPagination(pageNo, limit, setState, searchText, orderStatus) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new OrderDetailsService()
    service.getAllOrderDetailsWithSearchPagination(pageNo, limit, searchText, orderStatus)
        .then(da => {
            let result = da?.data?.getAllOrderDetailsWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                currentPage:pageNo,
                isLoading: false,

            }));
        })
}

export const getSingleOrderDetailsV2 = (id, setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderDetailsService();
    service.getSingleOrderDetailsV2(id).then(res => {
        let data = res?.data?.getSingleOrderDetailsV2
        if (data) {

            setState((prev) => ({
                ...prev,
                singleOrderData: data,
                isLoading: false

            }));
        }
    })
}
export async function returnRejectOrderStatus(id, input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderDetailsService()
    service.returnRejectOrderStatus(id, input)
        .then(da => {
            let data = da?.data?.returnRejectOrderStatus
            getSingleOrderDetailsV2(id, setState)
            getAllOrderNotes(id, setState);

            setState((prev) => ({ ...prev, isLoading: false }))

        })
}

export async function updateAWBTrackingNumber(id, shipmentProviderId, awb, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderDetailsService()
    service.updateAWBTrackingNumber(id, shipmentProviderId, awb)
        .then(da => {
            let data = da?.data?.updateAWBTrackingNumber
            getSingleOrderDetailsV2(id, setState)

            setState((prev) => ({ ...prev, isLoading: false, awbPopup: false }))

        })
}
export async function updateMarkASReceived(id, markAsReceived, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderDetailsService()
    service.updateMarkASReceived(id, markAsReceived)
        .then(da => {
            let data = da?.data?.updateMarkASReceived
            getSingleOrderDetailsV2(id, setState)
            getAllOrderNotes(id, setState);
            setState((prev) => ({ ...prev, isLoading: false, markReceivedPopup: false }))

        })
}

export async function updateMarkasClosedStatus(id, markAsClose, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderDetailsService()
    service.updateMarkasClosedStatus(id, markAsClose)
        .then(da => {
            let data = da?.data?.updateMarkasClosedStatus
            getSingleOrderDetailsV2(id, setState)
            getAllOrderNotes(id, setState);
            setState((prev) => ({ ...prev, isLoading: false}))

        })
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/returns`, search: `?${createSearchParams(search)}` })
}