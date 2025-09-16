import { createSearchParams } from 'react-router-dom'
import AutomationService from './service'



export async function createAutomation(input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new AutomationService()
    service.createAutomation(input)
        .then(da => {
            let data = da?.data?.createAutomation
            setState((prev) => ({
                ...prev,
                isLoading: false,
            }))

        })
}



export async function getAllAutomationWithSearchPagination(pageNo, limit, setState, searchText) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new AutomationService()
    service.getAllAutomationWithSearchPagination(pageNo, limit, searchText)
        .then(da => {
            let result = da?.data?.getAllAutomationWithSearchPagination;

            setState(prev => ({
                ...prev,
                data: result?.data,
                totalCount: result?.count,
                isLoading: false
            }));
        })
}


export const formFields = [
    {
        eventType: "return-request",
        eventLabel: "Return Request",
        actionList: [{ actionType: "label-generate", actionLabel: "Shipping Label Generate" }]
    },

    {
        eventType: "exchange-request",
        eventLabel: "Exchange Request",
        actionList: [{ actionType: "label-generate", actionLabel: "Shipping Label Generate" }]
    },

    {
        eventType: "shipment-exchange-request",
        eventLabel: "Shipment Exchange Request",

        eventPaymentModeType: [
            { type: "Cash On Delivery", value: "Cash On Delivery", deliveryValue: "" },
            { type: "Prepaid", value: "Prepaid", deliveryValue: "" }],

        actionList: [
            { actionType: "create-exchange-order", actionLabel: "Fulfillment Orders Release Holds" },
            { actionType: "issue-refund", actionLabel: "IssueRefund" }],

        operatorList: [
            { type: "Less than", value: "lessthan" },
            { type: "More than", value: "morethan" },
            { type: "More than Equal", value: "morethanequal" },
            { type: "Less than Equal", value: "lessthanequal" }],

        actionModePayment: [
            { type: "Refund to original payment method via Shopify", value: "original-payment-method" },
            { type: "Payout Link", value: "payout-link" },
            { type: "Direct Payout", value: "direct-payout" },
        ],
        feesList: {
            restockFees: { restockFees: "", title: "Deduct restocking fee" },
            taxRefund: { taxRefund: "", title: "Deduct taxes from refund" },
            shipmentCost: { shipmentCost: "", title: "Deduct reverse shipment cost" }
        }
    },

    {
        eventType: "shipment-return-request",
        eventLabel: "Shipment Return Request",
        eventPaymentModeType: [
            { type: "Cash On Delivery", value: "Cash On Delivery", deliveryValue: "" },
            { type: "Prepaid", value: "Prepaid", deliveryValue: "" }],

        actionList: [
            // { actionType: "create-exchange-order", actionLabel: "Create Exchange Order" },
            { actionType: "issue-refund", actionLabel: "IssueRefund" }],

        operatorList: [
            { type: "Less than", value: "lessthan" },
            { type: "More than", value: "morethan" },
            { type: "More than Equal", value: "morethanequal" },
            { type: "Less than Equal", value: "lessthanequal" }],

        actionModePayment: [
            { type: "Refund to original payment method via Shopify", value: "original-payment-method" },
            { type: "Payout Link", value: "payout-link" },
            { type: "Direct Payout", value: "direct-payout" },
        ],

        feesList: {
            restockFees: { restockFees: "", title: "Deduct restocking fee" },
            taxRefund: { taxRefund: "", title: "Deduct taxes from refund" },
            shipmentCost: { shipmentCost: "", title: "Deduct reverse shipment cost" }
        }
    },

    {
        eventType: "return-item-markAs-received",
        eventLabel: "Return Item Received",
        eventPaymentModeType: [
            { type: "Cash On Delivery", value: "Cash On Delivery", deliveryValue: "" },
            { type: "Prepaid", value: "Prepaid", deliveryValue: "" }],

        actionList: [
            { actionType: "create-exchange-order", actionLabel: "Fulfillment Orders Release Holds" },
            { actionType: "issue-refund", actionLabel: "IssueRefund" }],

        operatorList: [
            { type: "Less than", value: "lessthan" },
            { type: "More than", value: "morethan" },
            { type: "More than Equal", value: "morethanequal" },
            { type: "Less than Equal", value: "lessthanequal" }],

        actionModePayment: [
            { type: "Refund to original payment method via Shopify", value: "original-payment-method" },
            { type: "Payout Link", value: "payout-link" },
            { type: "Direct Payout", value: "direct-payout" },
        ],
        feesList: {
            restockFees: { restockFees: "", title: "Deduct restocking fee" },
            taxRefund: { taxRefund: "", title: "Deduct taxes from refund" },
            shipmentCost: { shipmentCost: "", title: "Deduct reverse shipment cost" }
        }
          
        

    },


]




export async function updateAutomation(id, input, setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new AutomationService()
    service.updateAutomation(id, input)
        .then(da => {
            let data = da?.data?.updateAutomation
            getAutomation(id, setState)
            setState((prev) => ({ ...prev, isLoading: false }))

        })
}

export async function updateAutomationStatus(id, status, pageNo, limit, setState, searchText) {
    const service = new AutomationService()
    service.updateAutomationStatus(id, status)
        .then(da => {
            let data = da?.data?.updateAutomationStatus
            getAllAutomationWithSearchPagination(pageNo, limit, setState, searchText)

        })
}
export async function removeAutomation(id, pageNo, limit, setState, searchText) {
    const service = new AutomationService()
    service.removeAutomation(id)
        .then(da => {
            let data = da?.data?.removeAutomation
            getAllAutomationWithSearchPagination(pageNo, limit, setState, searchText)

        })
}
export async function getAllLocation(setState) {
    const service = new AutomationService()
    service.getAllLocation()
        .then(da => {
            let data = da?.data?.getAllLocation
            if(data?.error == false){
            setState((prev) => ({ ...prev, locationData: data?.data }))
            }else{
            setState((prev) => ({ ...prev, locationData: []}))

            }
        })
}
export const getAutomation = (id, setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new AutomationService();
    service.getAutomation(id).then(res => {
        let data = res?.data?.getAutomation

        if (data) {

            setState((prev) => ({
                ...prev,
                _id: data?._id,
                name: data?.name,
                eventLabel: data?.eventLabel,
                event: data?.event,
                action: data?.action,
                selectedShimentProviderId: data?.actionShipmentProviderId,
                actionPackageId: data?.actionPackageId,
                actionWarehouseId: data?.actionWarehouseId,
                selectedProviderId: data?.actionPaymentProviderId,
                selectedReasons: data?.eventReasons,
                actionPackageConditionType: data?.actionPackageConditionType,
                selectedPaymentMode: data?.eventPaymentMode,
                actionpackageCondition: data?.actionPackageConditions,
                actionWarehouseConditions: data?.actionWarehouseConditions,
                selectedOperator: data?.eventDeliveryOperator,
                eventDeliveryValue: data?.eventDeliveryValue,
                selectedActionMode: data?.actionModeOfPayment,
                actionRestockingFees: data?.actionRestockingFees,
                actionReverseShipmentCost: data?.actionReverseShipmentCost,
                actionRefundTax: data?.actionRefundTax,
                selectedEventType: data?.event,
                actionLabel: data?.actionLabel,
                selectedAction: data?.action,
                packageId:data?.actionPackageId,
                wareHouseId:data?.actionWarehouseId

            }));
        }
    })
}
export function addDataToSearch(navigate, pageNo, searchText) {
    const state = {};
    let search = {}
    if (pageNo > 1) search["pageNo"] = pageNo
    if (searchText !== "") search["searchText"] = searchText
    navigate({ pathname: `/automation`, search: `?${createSearchParams(search)}` })
}