import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  name: string;
  count: number;
}

const cartSlice = createSlice({
  name: "cart",
  initialState: [] as CartItem[],
  reducers: {
    increaseCount(state, actions) {
      const id = actions.payload;
      return state.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      );
    },
    addCartItem(state, actions) {
      const newState = actions.payload;
      const foundItem = state.findIndex((item) => item.id === newState.id);
      if (foundItem !== -1) {
        state[foundItem].count += 1;
        return;
      }
      state.push(newState);
    },
    deleteCartItem(state, actions) {
      const id = actions.payload;
      return state.filter((item) => item.id !== id);
    },
  },
});

export const { increaseCount, addCartItem, deleteCartItem } = cartSlice.actions;

export default cartSlice;
