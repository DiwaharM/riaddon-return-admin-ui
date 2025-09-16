import DashBoardService from "./service"

export async function getAllCountsOrderStatus(setState)   {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new DashBoardService()
    service.getAllCountsOrderStatus()
        .then(da => {
            let data = da?.data?.getAllCountsOrderStatus

            setState((prev) => ({ ...prev,
                orderStatusDetails: data || [],
                 isLoading: false }))

        })
}



export async function getRecentlyActivityNotes(setState) {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new DashBoardService()
    service.getRecentlyActivityNotes()
        .then(da => {
            let result = da?.data?.getRecentlyActivityNotes;

            setState(prev => ({
                ...prev,
                notes: result || [],
                isLoading:false
        
            }));
        })
}