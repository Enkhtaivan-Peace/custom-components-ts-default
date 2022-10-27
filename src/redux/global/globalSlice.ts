import { createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "redux/store";

interface IGlobalState {
  isSidebarOpen: boolean;
}
const initialGlobalState: IGlobalState = {
  isSidebarOpen: false,
};

const globalSlice = createSlice({
  name: "global",
  initialState: initialGlobalState,
  reducers: {
    toggleSidebar(state: IGlobalState, action: PayloadAction<any>) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
  },
  extraReducers: (builder) => {},
});

export const selectGlobalStore = (state: RootState) => state.global;
export const { toggleSidebar } = globalSlice.actions;
export default globalSlice.reducer;
