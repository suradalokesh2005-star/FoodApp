import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {

    // ADD TO CART
    addToCart: (state, action) => {
      const existingItem = state.find(
        item => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    // REMOVE ITEM
    removeFromCart: (state, action) => {
      return state.filter(
        item => item.name !== action.payload.name
      );
    },

    // INCREMENT QUANTITY
    incrementQuantity: (state, action) => {
      const existingItem = state.find(
        item => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      }
    },

    // DECREMENT QUANTITY
    decrementQuantity: (state, action) => {
      const itemIndex = state.findIndex(
        item => item.name === action.payload.name
      );

      if (itemIndex !== -1) {
        if (state[itemIndex].quantity > 1) {
          state[itemIndex].quantity -= 1;
        } else {
          state.splice(itemIndex, 1);
        }
      }
    },

    // CLEAR ENTIRE CART
    clear: () => {
      return [];
    }

  }
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clear
} = cartSlice.actions;

export default cartSlice.reducer;