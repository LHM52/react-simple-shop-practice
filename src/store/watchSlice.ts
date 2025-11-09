import { createSlice } from "@reduxjs/toolkit";

interface WatchType {
  id: number;
  name: string;
  img: string;
}

const initialState: WatchType[] = JSON.parse(
  localStorage.getItem("watched") || "[]"
);
const watchSlice = createSlice({
  name: "watch",
  initialState,
  reducers: {
    addWatch(state, actions) {
      const newState = state.findIndex(
        (item) => item.id === actions.payload.id
      );
      if (newState !== -1) return;
      if (state.length > 5) {
        state.shift();
      }

      state.push(actions.payload);
      localStorage.setItem("watched", JSON.stringify(state));
    },
    deleteWatch(state, actions) {
      const newState = state.filter((item) => item.id !== actions.payload);
      localStorage.setItem("watched", JSON.stringify(newState));
      return newState;
    },
  },
});

export const { addWatch, deleteWatch } = watchSlice.actions;
export default watchSlice;
