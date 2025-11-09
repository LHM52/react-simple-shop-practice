import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: [{ id: 1, name: "kim", age: 20 }],
  reducers: {
    changeUser(state, actions) {
      const params = actions.payload;
      return state.map((item) => ({ ...item, age: item.age + params }));
    },
  },
});

export const { changeUser } = userSlice.actions;

export default userSlice;
