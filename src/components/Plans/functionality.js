import PlanService from "../Plans/service"


export async function createSubscription(input)   {
    const service = new PlanService()
    service.createSubscription(input)
        .then(da => {
            let data = da?.data?.createSubscription
            if (data?.error == false) {
           
            }
        })
}

export const updateSubscription = (id,input,setState) => {
    const service = new PlanService();
    service.updateSubscription(id,input).then(res => {
        console.log(res);
        
        let data = res?.data?.updateSubscription
    })
}

export function getSubscription(setState) {
    const service = new PlanService()
    service.getSubscription()
        .then(da => {
            let data = da?.data?.getSubscription

            if(setState){

            }
        })
}

export function getAllEnabledSubscription(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PlanService()
    service.getAllEnabledSubscription()
        .then(da => {
            let data = da?.data?.getAllEnabledSubscription
            if(data){
                setState((prev) => ({
                ...prev,
                data: data?.data,
                isLoading: false
            }));
        }
        })
}

export function appSubscriptionCreate(input, id, navigate) {
    const service = new PlanService()
    service.appSubscriptionCreate(id)
        .then(da => {
            let data = da?.data?.appSubscriptionCreate
            console.log("appSubscriptionCreate",data);
            if (data?.free) {
                navigate("/account")
            } else {
                window.location.href = data?.confirmationUrl;
                // getAppSubscriptionCreate(navigate)
            }
        })
}

export const getAppSubscriptionCreate = (navigate) => {
    const service = new PlanService();
    service.getAppSubscriptionCreate().then(res => {
        // console.log(res,"id");
        let data = res?.data?.getAppSubscriptionCreate
        // console.log(data,"data")

        if(data){
            // navigate(data.confirmationUrl);
            window.location.href = data.confirmationUrl;
        //     setData((prev) => ({
        //     ...prev,
        //     confirmationUrl: data.confirmationUrl,
        // }));
    }
    } )
}

export function getRecurringApplicationCharge(chargeId, navigate) {
    const service = new PlanService()
    service.getRecurringApplicationCharge(chargeId)
        .then(da => {
            let data = da?.data?.setRecurringCharge
            navigate("/account")
        })
}


export const getRecurringPlanDetails = (setState,navigate) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new PlanService();
    service.getRecurringPlanDetails().then(res => {
        let data = res?.data?.getRecurringPlanDetails
        if (data === null || data?.status != 'active') navigate('/plans')
            if(data){
            setState((prev) => ({
            ...prev,
           plan:data,
           isLoading: false
        }));

    }



    } )
}
export const getRecurringPlanDetails1 = (setData,navigate) => {
    const service = new PlanService();
    service.getRecurringPlanDetails().then(res => {
        let data = res?.data?.getRecurringPlanDetails
        if (data === null || data?.status != 'active') navigate('/plans')

            
        if(data){
            setData((prev) => ({
            ...prev,
            name: data.name,
            price: data.price,
            trialEndOn: data.trialEndOn,
            trialDays: data.trialDays,
            currency: data.currency,
            billingOn: data.billingOn,
            chargeId: data.chargeId,
            status: data.status,
            type: data.type
        }));
        appSubscriptionCancel()

    }


    } )
}