import { client } from "../../config/graphql.configuration"
import { createOrderNotes, getAllOrderNotes, getOrderNotes, removeOrderNotes, updateOrderNotes } from "./graphql"


export default class OrderNotesService {
   
    createOrderNotes(input) {
        return client.mutate({
            mutation: createOrderNotes,
            variables: {
                input: input
            }
        })
    }
    getAllOrderNotes(orderId) {
        return client.query({
            query: getAllOrderNotes,
            variables: {
                orderId: orderId,
             
                
            },
            fetchPolicy: 'network-only'
        })
    }

    getOrderNotes(id) {
        return client.query({
            query: getOrderNotes,
            variables: {
                id: id
            
                
            },
            fetchPolicy: 'network-only'
        })
    }

    removeOrderNotes(id) {
        return client.mutate({
            mutation: removeOrderNotes,
            variables: {
                id: id
            }
        })
    }

    updateOrderNotes(id,input) {
        return client.mutate({
            mutation: updateOrderNotes,
            variables: {
                id: id,
                input:input
            }
        })
    }

}