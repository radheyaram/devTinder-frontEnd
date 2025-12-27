import { createSlice } from "@reduxjs/toolkit";
const requestsSlice = createSlice({
  name: "requests",
  initialState: [],
  reducers: {
    addRequest: (state, action) => action.payload,
    clearRequest: (state, action) => {
      return state.filter((s) => s._id !== action.payload);
    },
  },
});
export const { addRequest, clearRequest } = requestsSlice.actions;
export default requestsSlice.reducer;
