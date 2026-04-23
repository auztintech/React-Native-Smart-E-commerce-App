import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
  id: number | string;
  name: string;
  quantity: number;
  sum: number;
  price: number;
}

interface CartState {
  items: CartItem[];
}
const initialState: CartState = {
  items: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    addItemToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        ((existingItem.quantity += 1),
          (existingItem.sum += action.payload.price));
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
          sum: action.payload.price,
        });
      }
    },

    removeItemFromCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem && existingItem.quantity != 1) {
        existingItem.quantity -= 1;
        existingItem.sum -= action.payload.price;
      } else {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id,
        );
      }
    },
    removeProductFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
    emptyCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addItemToCart,
  removeItemFromCart,
  removeProductFromCart,
  emptyCart,
} = cartSlice.actions;
export default cartSlice.reducer;
