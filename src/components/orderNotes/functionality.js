import OrderNotesService from './service'

export async function createOrderNotes(input,orderId,setState,getAllNotes)   {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new OrderNotesService()
    service.createOrderNotes(input)
        .then(da => {
            let data = da?.data?.createOrderNotes
            getAllNotes()
            setState((prev) => ({ ...prev, isLoading: false }))

        })
}



export async function getAllOrderNotes(orderId,setState) {
    setState((prev) => ({ ...prev, isLoading: true }))

    const service = new OrderNotesService()
    service.getAllOrderNotes(orderId)
        .then(da => {
            let result = da?.data?.getAllOrderNotes;

            setState(prev => ({
                ...prev,
                notesData: result || [],
                isLoading:false
        
            }));
        })
}





export async function updateOrderNotes(id,input,orderId,setState,getAllNotes)   {
    const service = new OrderNotesService()
    service.updateOrderNotes(id,input)
        .then(da => {
            let data = da?.data?.updateOrderNotes
            setState((prev) => ({
                ...prev,
                isEdit: false,
                editingIndex: null
            }));
            getAllNotes()

        })
}
export async function removeOrderNotes(id,orderId,setState,getAllNotes)   {
    const service = new OrderNotesService()
    service.removeOrderNotes(id)
        .then(da => {
            let data = da?.data?.removeOrderNotes
            
            getAllNotes()

        })
}

export const getOrderNotes = (id,setState) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    const service = new OrderNotesService();
    service.getOrderNotes(id).then(res => {
        let data = res?.data?.getOrderNotes
        if(data){
    
        setState((prev) => ({
            ...prev,
            _id: data?._id,
            name : data?.name,
            message : data?.message,
            orderId:data?.orderId,
            isLoading: false
        }));
    }
    } )
}
