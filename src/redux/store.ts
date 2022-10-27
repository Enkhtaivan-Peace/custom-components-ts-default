import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import uiStore from "common/ui/uiStore";
import counterReducer from "./counter/counterSlice";
import productReducer from "./product/productSlice";
import globalReducer from "./global/globalSlice";
export const store = configureStore({
  reducer: {
    global: globalReducer,
    ui: uiStore,
    counter: counterReducer,
    productStore: productReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
