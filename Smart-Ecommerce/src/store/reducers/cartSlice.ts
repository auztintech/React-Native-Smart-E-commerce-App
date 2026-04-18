import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: []
}
const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addItemToCart: (state, action) =>{
            state.items.push({
                ...action.payload,
                quantity: 1,
                sum: action.payload.price
            })
        }
        //addItemToCart

        //removeItemFromCart


        //removeProductFromCart

        //emptyCart
    }
})


export const {addItemToCart} = cartSlice.actions
export default cartSlice.reducer