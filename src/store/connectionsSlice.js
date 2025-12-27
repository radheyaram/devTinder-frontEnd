import { createSlice } from "@reduxjs/toolkit";
const connectionsSlice = createSlice({
  name: "connections",
  initialState: [],
  reducers: {
    addConnection: (state, action) => action.payload,
    clearConnection: () => [],
  },
});
export const { addConnection, clearConnection } = connectionsSlice.actions;
export default connectionsSlice.reducer;
